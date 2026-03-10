import React from 'react'
import HeroSection from '../../components/HeroSection/HeroSection'
import { useAuth } from '../../UseAuthhooks/UseAuth'


const Home = () => {
  const {name}=useAuth();
  return (
    <>
      <HeroSection primaryLabel='Welcome Back, 'secondaryLabel='Manage all the Runbook available on the platform' userName={name}/>
    </>
  )
}

export default Home