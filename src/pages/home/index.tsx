import { useAuthStore } from '../../store/AuthStore';
import HeroSection from '../../components/HeroSection/HeroSection'


const Home = () => {
  // const {name}=useAuth();
   const userDetails=useAuthStore((state)=>state.user);
  return (
    <>
      <HeroSection primaryLabel='Welcome Back, 'secondaryLabel='Manage all the Runbook available on the platform' userName={userDetails?.username}/>

    </>
    // "Hello World"
  )
}

export default Home