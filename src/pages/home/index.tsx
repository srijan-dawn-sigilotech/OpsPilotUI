import { useStore } from '../../store/user.Store';
import HeroSection from '../../components/HeroSection/HeroSection'


const Home = () => {
  // const {name}=useAuth();
   const userDetails=useStore();
  return (
    <>
      <HeroSection primaryLabel='Welcome Back, 'secondaryLabel='Manage all the Runbook available on the platform' userName={userDetails?.user?.username}/>

    </>
    // "Hello World"
  )
}

export default Home