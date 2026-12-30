
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.response import Response

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.serializers import TokenRefreshSerializer

from django.contrib.auth import authenticate
from django.conf import settings
from .serializers import UserSerializer, LoginSerializer
from django.conf import settings
from django.contrib.auth.decorators import login_required
from django.shortcuts import redirect
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie

@ensure_csrf_cookie
def csrf(request):
    return JsonResponse({"detail": "CSRF cookie set"})


class RegisterAPIView(APIView):
    authentication_classes = []

    def post(self, request):
        serializer = UserSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response(
                {"message": "Registration successful"},
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginAPIView(APIView):
    authentication_classes = []

    def post(self, request):
        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():
            email = serializer.validated_data["email"]
            password = serializer.validated_data["password"]

            user = authenticate(
                request,
                username=email,
                password=password
            )

            if user is not None:
                refresh = RefreshToken.for_user(user)
                access = refresh.access_token

                response = Response({
                    "message": "Login successful"
                })

                response.set_cookie(
                    key="refresh",
                    value=str(refresh),
                    httponly=True,
                    secure=not settings.DEBUG,
                    samesite="Lax",
                    path="/"
                )

                response.set_cookie(
                    key="access",
                    value=str(access),
                    httponly=True,
                    secure=not settings.DEBUG,
                    samesite="Lax",
                    path="/"
                )

                return response

            return Response(
                {"error": "Invalid email or password"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class TokenRefreshAPIView(APIView):
    authentication_classes = []

    def post(self, request):
        raw_token = request.COOKIES.get("refresh")

        if not raw_token:
            return Response(
                {"error": "Refresh token does not exist"},
                status=status.HTTP_401_UNAUTHORIZED
            )
        try:
            token_serializer = TokenRefreshSerializer(
            data={"refresh": raw_token}
        )
            token_serializer.is_valid(raise_exception=True)

            token = token_serializer.validated_data

            response = Response({
            "message": "Token refreshed successfully"
        })

            response.set_cookie(
            key="access",
            value=token["access"],
            httponly=True,
            secure=not settings.DEBUG,
            samesite="Lax",
            path="/"
        )

            response.set_cookie(
                key="refresh",
                value=token["refresh"],
                httponly=True,
                secure=not settings.DEBUG,
                samesite="Lax",
                path="/"
            )

            return response
        except Exception as e:
                    return Response(
                        {"error": str(e)},
                        status=status.HTTP_401_UNAUTHORIZED
                    )
        



@login_required
def google_login_complete(request):

    user = request.user

    refresh = RefreshToken.for_user(user)
    access = refresh.access_token

    response = redirect(settings.FRONTEND_URL)

    response.set_cookie(
        key="access",
        value=str(access),
        httponly=True,
        secure=not settings.DEBUG,
        samesite="Lax",
        path="/",
    )

    response.set_cookie(
        key="refresh",
        value=str(refresh),
        httponly=True,
        secure=not settings.DEBUG,
        samesite="Lax",
        path="/",
    )

    return response