import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {Box, Typography, Stack, Card,  CardContent, Avatar, Button} from '@mui/material';

import doctorsData from '../data/doctors'


const DoctorProfile = () => {
    const id = useParams().id

    const [doctor, setDoctor] = useState({})


    useEffect(() => {
        const SelectedDoctor = doctorsData.find(each => each.id === Number(id))
        setDoctor(SelectedDoctor)
    }, [id])

    console.log(id, doctor)

    const renderDoctorCard = () => {
        return(
            <Card sx={{p: 2, width: 500, height: 650, borderRadius: '18px', boxShadow: 3, "&:hover": { boxShadow: 6 } }}>
                <CardContent  sx={{ overflowY: 'auto', height:'100%'}}>
                    <Stack spacing={2.5} sx={{ overflowY: 'auto', height:'100%'}}>
                        <Avatar src={doctor.image} alt={doctor.name} sx={{ width: 96, height: 96, mx: "auto", alignSelf: 'center' }} />
                        <Typography variant="h6" align="center" sx={{ mt: 2, fontWeight: "bold" }}>
                            {doctor.name}
                        </Typography>
                        <Typography variant="body2" align="center" color="text.secondary">
                            {doctor.specialization}
                        </Typography>
                        <Typography variant="body2" align="center" color="text.secondary">
                            {doctor.experience} {' experience'}
                        </Typography>
                        <Typography variant="body2" align="center" color="text.secondary">
                            {'Rating '}{doctor.rating} 
                        </Typography>
                        <Typography variant="body2" align="center" color="text.secondary">
                            {'Location : '}{doctor.location} 
                        </Typography>
                        <Typography
                            variant="body2"
                            align="center"
                            sx={{ mt: 1, color: doctor.availabilityStatus === "Available Today" ? "success.main" : "error.main" }}
                        >
                            {'Status : '}{doctor.availabilityStatus}
                        </Typography>
                        <Typography variant="body2" align="center" color="text.secondary">
                             {doctor.name} {doctor.description} 
                        </Typography>
                        <Link to={`/appointmentForm/${id}`}  style={{textDecoration: 'none', display: 'flex', justifyContent: 'center'}}>
                            <Button fullWidth disabled={doctor.availabilityStatus !== "Available Today"}  variant="contained">Book Appointment</Button>
                        </Link>
                        </Stack>
                    </CardContent>
                </Card>
        )
    }

    const renderLoadingCard = () => {
        return(
            <Card sx={{p: 2, width: 500, height: 600, borderRadius: '18px', boxShadow: 3, "&:hover": { boxShadow: 6 }, display: 'flex', justifyContent:'center', alignItems:'center' }}>
                <Typography variant="h1" component="h1" sx={{ color: '#1f2937', fontSize: '28px', fontWeight: 'bold', }} align="center">
                    Loading ...
                </Typography>
            </Card>
        )
    }
    
    return(
        <Box maxWidth="lg" sx={{ p: { xs: 1, sm: 2, md: 3, lg: 4, xl: 5 }, maxWidth: '100%', width: {
        xs: '100%',
        sm: '90%',
        md: '80%',
        lg: '70%',
        xl: '60%',
        },margin: '0 auto', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}
        >
         {Object.keys(doctor).length === 0? renderLoadingCard() : renderDoctorCard()}       
        </Box>
    )
}

export default DoctorProfile