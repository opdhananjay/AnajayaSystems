/**
 * Homepage. Sections import directly (not via sections/home/index.js) so the
 * older, unused sections are not pulled into the bundle. The previous
 * homepage sections remain in sections/home/ and in the dated backup folder.
 */
import Seo from '../seo/Seo';
import HomeHero from '../sections/home/HomeHero';
import BusinessAreas from '../sections/home/BusinessAreas';
import ProductEcosystem from '../sections/home/ProductEcosystem';
import InDevelopment from '../sections/home/InDevelopment';
import WhyAnjaya from '../sections/home/WhyAnjaya';
import CustomSoftware from '../sections/home/CustomSoftware';
import UseCases from '../sections/home/UseCases';
import Approach from '../sections/home/Approach';
import FounderLed from '../sections/home/FounderLed';
import ContactCTA from '../sections/home/ContactCTA';

const Home = () => (
  <>
    <Seo
      title="Business Software and Custom Software Development"
      description="Business software for Indian SMEs — CRM, GST billing, inventory, support desk and projects — plus custom web applications, APIs and integrations."
      pathname="/"
      keywords={[
        'business software India',
        'CRM for real estate',
        'GST invoicing software',
        'inventory management software',
        'custom software development',
      ]}
    />
    <HomeHero />
    <BusinessAreas />
    <ProductEcosystem />
    <InDevelopment />
    <WhyAnjaya />
    <CustomSoftware />
    <UseCases />
    <Approach />
    <FounderLed />
    <ContactCTA />
  </>
);

export default Home;
