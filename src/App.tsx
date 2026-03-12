// import React from 'react'
import HeroSection from './components/HeroSection/HeroSection'
import MainLayout from './layouts/MainLayout'
import Home from './pages/home'
import ChangePasswordForm from './pages/LoginForms/ChangePasswordForm/ChangePasswordForm'
import CompanyOnboardingSignIN from './pages/LoginForms/CompanyOnboardingSignIN/CompanyOnboardingSignIN'
import OnboardUsers from './pages/LoginForms/OnboardUsersRegister/OnboardUsers'
import { Routers } from './router/Routers'

function OpsPilot() {
  return (
    <div>
          <Routers/>
      {/* <HeroSection/>
      <OnboardUsers/>
      <ChangePasswordForm/>
      <CompanyOnboardingSignIN/> */}
    
    </div>
  )
}

export default OpsPilot