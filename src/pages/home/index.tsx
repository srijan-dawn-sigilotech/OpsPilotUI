import { useAuthStore } from '../../store/AuthStore';
import HeroSection from '../../components/HeroSection/HeroSection'


const Home = () => {
  
   const userDetails=useAuthStore((state)=>state.user);
  return (
    <>
      <HeroSection primaryLabel='Welcome Back, 'secondaryLabel='Manage all the Runbooks available on the platform' userName={userDetails?.username}/>

    </>
    
  )
}

export default Home