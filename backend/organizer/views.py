
from django.shortcuts import get_object_or_404
from django.db import transaction
from urllib.parse import urljoin

from rest_framework.views import APIView
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

import requests

from .models import Resource, Category
from .serializers import ResourceSerializer, CategorySerializer
from .permissions import IsOwner


N8N_WEBHOOK_URL = "http://localhost:5678/webhook/linkstagram-resource"


class ResourceAPIView(APIView):
    permission_classes = [IsAuthenticated, IsOwner]

    def get(self, request, pk=None):

        if pk is None:
            resources = Resource.objects.filter(owner=request.user)
            category_id = request.query_params.get("category_id")

            categories = Category.objects.filter(owner=request.user)
            serialized_categories = CategorySerializer(
                categories,
                many=True
            )

            if category_id:
                resources = resources.filter(category_id=category_id)

                category = get_object_or_404(
                    Category,
                    id=category_id,
                    owner=request.user
                )

                serialized_category = CategorySerializer(category)

            serialized_resources = ResourceSerializer(
                resources,
                many=True
            )

            if category_id:
                return Response({
                    "category": serialized_category.data,
                    "resources": serialized_resources.data,
                    "categories": serialized_categories.data
                })

            return Response(serialized_resources.data)

        else:
            resource = get_object_or_404(
                Resource,
                id=pk,
                owner=request.user
            )

            self.check_object_permissions(request, resource)

            serialized_resource = ResourceSerializer(resource)

            return Response(serialized_resource.data)

    def post(self, request):
        serializer = ResourceSerializer(
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        with transaction.atomic():
            resource = get_object_or_404(
                Resource,
                id=pk,
                owner=request.user
            )

            self.check_object_permissions(request, resource)

            category = resource.category
            resource.delete()

            if not category.resource_set.exists():
                category.delete()

        return Response(status=status.HTTP_204_NO_CONTENT)

    def put(self, request, pk):
        resource = get_object_or_404(
            Resource,
            id=pk,
            owner=request.user
        )

        self.check_object_permissions(request, resource)

        serializer = ResourceSerializer(
            resource,
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        resource = get_object_or_404(
            Resource,
            id=pk,
            owner=request.user
        )

        self.check_object_permissions(request, resource)

        serializer = ResourceSerializer(
            resource,
            data=request.data,
            partial=True,
            context={"request": request}
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class AIResourceAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        url = request.data.get("url")

        if not url:
            return Response(
                {"error": "URL is required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            response = requests.post(
                N8N_WEBHOOK_URL,
                json={"url": url},
                timeout=60
            )

            response.raise_for_status()

            resource_data = response.json()

            favicon_url = resource_data.get("favicon_url", "")

            if favicon_url:
                resource_data["favicon_url"] = urljoin(
                    url,
                    favicon_url
                )

            serializer = ResourceSerializer(
                data=resource_data,
                context={"request": request}
            )

            if serializer.is_valid():
                serializer.save()

                return Response(
                    serializer.data,
                    status=status.HTTP_201_CREATED
                )

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        except ValueError:
            return Response(
                {"error": "n8n returned invalid JSON"},
                status=status.HTTP_502_BAD_GATEWAY
            )


class CategoryListAPIView(generics.ListAPIView):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Category.objects.filter(owner=self.request.user)
