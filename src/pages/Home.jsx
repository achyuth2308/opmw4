import HeroSection from '@/components/home/HeroSection'
import DivisionsGrid from '@/components/home/DivisionsGrid'
import StatsCounter from '@/components/home/StatsCounter'
import LocationsSection from '@/components/home/LocationsSection'
import WhyOPMW from '@/components/home/WhyOPMW'
import CTASection from '@/components/home/CTASection'

const Home = () => {
    return (
        <>
            <HeroSection />
            <DivisionsGrid />
            <StatsCounter />
            <LocationsSection />
            <WhyOPMW />
            <CTASection />
        </>
    )
}

export default Home
