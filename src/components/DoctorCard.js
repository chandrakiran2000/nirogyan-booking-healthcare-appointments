import React from "react";

import { Link } from "react-router-dom";
import {Typography, Card, CardContent, Avatar} from '@mui/material';



const DoctorCard = (doctor) => {
    return(
            <Link to={`/doctor/${doctor.doctor.id}`} style={{textDecoration: 'none'}}>
                <Card sx={{p: 2,minWidth: 150, width: 250, minHeight: 200, height: 280, borderRadius: '16px', boxShadow: 3, "&:hover": { boxShadow: 6 } }}>
                    <CardContent>
                        <Avatar src={doctor.doctor.image} alt={doctor.doctor.name} sx={{ width: 96, height: 96, mx: "auto" }} />
                        <Typography variant="h6" align="center" sx={{ mt: 2, fontWeight: "bold" }}>
                            {doctor.doctor.name}
                        </Typography>
                        <Typography variant="body2" align="center" color="text.secondary">
                            {doctor.doctor.specialization}
                        </Typography>
                        <Typography
                            variant="body2"
                            align="center"
                            sx={{ mt: 1, color: doctor.doctor.availabilityStatus === "Available Today" ? "green" : "red" }}
                        >
                           {doctor.doctor.availabilityStatus}
                        </Typography>
                    </CardContent>
                </Card>
            </Link>
        )
    }

export default DoctorCard