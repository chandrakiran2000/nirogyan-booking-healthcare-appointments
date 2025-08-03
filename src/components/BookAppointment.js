import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {Box, Typography, Stack, Card,  CardContent, Button, Container, TextField} from '@mui/material';


import doctorsData from '../data/doctors'

const BookAppointment = () => {
    const id = useParams().id
    
    const [form, setForm] = useState({name: '', email: '', datetime: ''})
    const [doctor, setDoctor] = useState({})
    const [submitted, setSubmitted] = useState(false);
    

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true)
        alert("Your appointment has been confirmed!")
    }

    useEffect(() => {
        const SelectedDoctor = doctorsData.find(each => each.id === Number(id))
        setDoctor(SelectedDoctor)
    }, [id])
    
    const getFormCard = () => {
        return(
            <Card sx={{p: 2, width: 500, height: 600, borderRadius: '18px', boxShadow: 3, "&:hover": { boxShadow: 6 } }}>
                <CardContent  sx={{ overflowY: 'auto', height:'100%'}}>
                    <Stack spacing={2.5} sx={{ overflowY: 'auto', height:'100%'}}>
                        <Container maxWidth="lg" sx={{ py: 4, }}>
                            <Typography variant="h4" align="center" sx={{ mb: 2, fontWeight: "bold" }}>
                                Book Appointment with {doctor.name}                                </Typography>
                            <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 4 }}>
                                {doctor.specialization}
                            </Typography>
                            <form onSubmit={handleSubmit}>
                                <Stack spacing={3} sx={{ overflowY: 'auto', height:'100%'}}>
                                    <TextField name="name" label="Patient Name" value={form.name} onChange={handleChange} required />
                                    <TextField name="email" label="Email" value={form.email} onChange={handleChange} required type='email'/>                                    <TextField name="datetime" label="Date & Time" value={form.datetime} onChange={handleChange} required type='datetime-local' InputLabelProps={{ shrink: true }}/>
                                    <Button variant="contained" type="submit">Confirm Appointment</Button>
                                </Stack>
                            </form>

                        </Container>
                    </Stack>
                </CardContent>
            </Card>
        )
    }

    const getSuccesCard = () => {
        return(
            <Card sx={{
                p: 2,
                width: 500,
                height: 600,
                borderRadius: '18px',
                boxShadow: 3,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                "&:hover": { boxShadow: 6 },
                }}
            >
                <CardContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center',}}>
                        <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
                            Appointment booked successfully
                        </Typography>
                        <Link to='/' style={{textDecoration: 'none'}}>
                            <Button variant="contained" type="button">
                                Goto Home Page
                            </Button>
                        </Link>
                    </Box>
                </CardContent>
            </Card>
        )
    }

    const getLoadingCard = () => {
        return(
            <Card sx={{
                p: 2,
                width: 500,
                height: 600,
                borderRadius: '18px',
                boxShadow: 3,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                "&:hover": { boxShadow: 6 },
                }}
            >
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
            {submitted ? getSuccesCard() : Object.keys(doctor).length === 0 ? getLoadingCard() : getFormCard()}
            
        </Box>
    )
}

export default BookAppointment