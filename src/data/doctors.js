import d1 from '../data/images/d1.jpg'
import d2 from '../data/images/d2.jpg'
import d3 from '../data/images/d3.jpg'
import d4 from '../data/images/d4.jpg'
import d5 from '../data/images/d5.jpg'
import d6 from '../data/images/d6.jpg'



const doctors =  [
  {
    "id": 1,
    "name": "Dr. Ananya Sharma",
    "specialization": "Cardiologist",
    "experience": "12 years",
    "location": "Hyderabad",
    "rating": 4.8,
    "availabilityStatus": "Available Today",
    "image": d2,
    "description" : " is a highly experienced cardiologist with over 12 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 2,
    "name": "Dr. Rajeev Kumar",
    "specialization": "Orthopedic Surgeon",
    "experience": "10 years",
    "location": "Bangalore",
    "rating": 4.6,
    "availabilityStatus": "Available Today",
    "image": d1,
    "description" : " is a highly experienced orthopedic surgeon with over 10 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 3,
    "name": "Dr. Nisha Agarwal",
    "specialization": "Dermatologist",
    "experience": "7 years",
    "location": "Mumbai",
    "rating": 4.7,
    "availabilityStatus":  "Fully Booked",
    "image": d3,
    "description" : " is a highly experienced dermatologist with over 7 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 4,
    "name": "Dr. Ravi Prakash",
    "specialization": "Pediatrician",
    "experience": "9 years",
    "location": "Delhi",
    "rating": 4.9,
    "availabilityStatus": "Available Today",
    "image": d4,
    "description" : " is a highly experienced pediatrician with over 9 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 5,
    "name": "Dr. Meera Joshi",
    "specialization": "Gynecologist",
    "experience": "11 years",
    "location": "Chennai",
    "rating": 4.5,
    "availabilityStatus": "On Leave",
    "image": d5,
    "description" : " is a highly experienced gynecologist with over 11 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 6,
    "name": "Dr. Madhavi",
    "specialization": "Gynecologist",
    "experience": "11 years",
    "location": "Chennai",
    "rating": 4.5,
    "availabilityStatus": "On Leave",
    "image": d6,
    "description" : " is a highly experienced gynecologist with over 11 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 7,
    "name": "Dr. Ananya Sharma",
    "specialization": "Cardiologist",
    "experience": "12 years",
    "location": "Hyderabad",
    "rating": 4.8,
    "availabilityStatus": "Available Today",
    "image": d2,
    "description" : " is a highly experienced cardiologist with over 12 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 8,
    "name": "Dr. Rajeev Kumar",
    "specialization": "Orthopedic Surgeon",
    "experience": "10 years",
    "location": "Bangalore",
    "rating": 4.6,
    "availabilityStatus": "Available Today",
    "image": d1,
    "description" : " is a highly experienced orthopedic surgeon with over 10 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 9,
    "name": "Dr. Nisha Agarwal",
    "specialization": "Dermatologist",
    "experience": "7 years",
    "location": "Mumbai",
    "rating": 4.7,
    "availabilityStatus":  "Fully Booked",
    "image": d3,
    "description" : " is a highly experienced dermatologist with over 7 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 10,
    "name": "Dr. Ravi Prakash",
    "specialization": "Pediatrician",
    "experience": "9 years",
    "location": "Delhi",
    "rating": 4.9,
    "availabilityStatus": "Available Today",
    "image": d4,
    "description" : " is a highly experienced pediatrician with over 9 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 11,
    "name": "Dr. Meera Joshi",
    "specialization": "Gynecologist",
    "experience": "11 years",
    "location": "Chennai",
    "rating": 4.5,
    "availabilityStatus": "On Leave",
    "image": d5,
    "description" : " is a highly experienced gynecologist with over 11 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  },
  {
    "id": 12,
    "name": "Dr. Madhavi",
    "specialization": "Gynecologist",
    "experience": "11 years",
    "location": "Chennai",
    "rating": 4.5,
    "availabilityStatus": "On Leave",
    "image": d6,
    "description" : " is a highly experienced gynecologist with over 11 years of dedicated service in treating heart-related conditions. She is known for her patient-centric approach and has successfully managed complex cardiac cases. Her expertise includes diagnosing heart disorders, performing non-invasive procedures, and advising on lifestyle changes to promote cardiovascular health."
  }
]

export default doctors;