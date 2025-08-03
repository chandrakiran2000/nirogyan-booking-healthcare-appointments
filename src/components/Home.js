import React, { useEffect, useState } from "react";
import {Box, Typography, Stack, TextField, Grid} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

import DoctorCard from "./DoctorCard";
import doctorsData from '../data/doctors'

const Home = () => {

    const [doctors, setDoctors] = useState([])
    const [searchValue, setSearchValue] = useState('')

    useEffect(() => {setDoctors(doctorsData)}, [])

    const handleChange = (e) => {
        const value = e.target.value
        setSearchValue(e.target.value)
        if (value.trim() === "") {
      setDoctors(doctorsData); // reset to full list
    } else{
        const searchDoctor = doctorsData.filter(eachDoctor => 
            eachDoctor.name.toLowerCase().includes(value.toLowerCase()) || eachDoctor.specialization.toLowerCase().includes(value.toLowerCase())
        )
        setDoctors(searchDoctor)
    }
        
    }
    
    return(
        <Box maxWidth="lg" sx={{ p: { xs: 1, sm: 2, md: 3, lg: 4, xl: 5 }, maxWidth: '100%', width: {
        xs: '100%',
        sm: '90%',
        md: '80%',
        lg: '70%',
        xl: '60%',
        },margin: '0 auto', }}
        >
            <Stack spacing={3}>
                <Typography variant="h1" component="h1" sx={{ color: '#1f2937', fontSize: '28px', fontWeight: 'bold', }} align="center">
                    Welcome to NirogGyan Healthcare
                </Typography>
                <Typography align="center" component="p">Book your appointment with top doctors effortlessly. Search by name or specialization to find the right healthcare professional for you.</Typography>
                <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", m: 2, }}>
                <Box align='center' bgcolor="#ffffff" sx={{display: "flex", justifyContent: 'space-between', alignItems: 'center', borderRadius: '28px', width:{xs: '100%', sm: '100%', md: '450px'}, margin: "15px", border: '1px solid #ffffff', height:"60px"}}>
                    <TextField id="search" value={searchValue} onChange={handleChange} variant="standard"  InputProps={{disableUnderline: true, sx: {borderRadius: '28px', marginLeft: '10px', bgcolor: '#ffffff', border: '0px', outline: 'none',width:{xs: '100%', sm: '100%', md: '400px'}}}} align="center"  placeholder="Search by name  or specialization..." />
                    <label htmlFor="search" style={{ cursor: 'pointer', marginTop: '5px', marginRight: '10px'}}>
                    <SearchIcon color="primary"/>
                    </label>
                </Box>
                </Box>
                { Object.keys(doctors).length === 0 &&
                    <Typography variant="h1" component="h1" sx={{ color: '#191c20ff', fontSize: '28px', fontWeight: 'bold', }} align="center">
                        No data found
                    </Typography>
                }
                <Grid container justifyContent='center' alignItems='center' spacing={2}>
                    {
                        doctors.map(eachdoctor => (
                            <Grid item xs={12} sm={6} md={4} key={eachdoctor.id}>
                                <DoctorCard doctor={eachdoctor} key={eachdoctor.id} />
                            </Grid>
                        ))
                    }
                </Grid>
                
            </Stack>
        </Box>
    )
}

export default Home