from django.db import models

class Student(models.Model):
    roll_no = models.CharField(max_length=20)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    course = models.CharField(max_length=50, blank=True)
    attendance = models.IntegerField(default=0)
    marks = models.FloatField(default=0)
    notes = models.TextField(blank=True)


    def __str__(self):
        return f"{self.first_name} {self.last_name}"
