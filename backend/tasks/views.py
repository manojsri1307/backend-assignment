from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Task
from .serializers import TaskSerializer
from .permissions import IsAdminOrOwner


class TaskListCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
    
        if request.user.role == 'admin':
            tasks = Task.objects.all()

        else:
            tasks = Task.objects.filter(created_by=request.user)

        serializer = TaskSerializer(tasks, many=True)

        return Response(serializer.data)

    def post(self, request):

        serializer = TaskSerializer(data=request.data)

        if serializer.is_valid():

            serializer.save(created_by=request.user)

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class TaskDetailView(APIView):

    permission_classes = [IsAuthenticated, IsAdminOrOwner]

    def get_object(self, pk):

        try:
            return Task.objects.get(pk=pk)

        except Task.DoesNotExist:
            return None

    def get(self, request, pk):

        task = self.get_object(pk)

        if not task:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        self.check_object_permissions(request, task)

        serializer = TaskSerializer(task)

        return Response(serializer.data)

    def put(self, request, pk):

        task = self.get_object(pk)

        if not task:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        self.check_object_permissions(request, task)

        serializer = TaskSerializer(
            task,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):

        task = self.get_object(pk)

        if not task:
            return Response(
                {"error": "Task not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        self.check_object_permissions(request, task)

        task.delete()

        return Response(
            {"message": "Task deleted successfully"},
            status=status.HTTP_204_NO_CONTENT
        )