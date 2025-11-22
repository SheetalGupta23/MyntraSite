import Header from "../components/Header";
import ShopBags from "../components/ShopBags";
import ShopCategory from "../components/ShopCategory";
import Footer from "../components/Footer";
import MedalBrands from "../components/MedalBrands";
import RisingStar from "../components/RisingStar";
import FetchStatus from "../components/FetchStatus";

const App = () => {
  return (
    <>
      <Header />
      <MedalBrands />
      <RisingStar />

      <FetchStatus />

      <ShopBags />
      <ShopCategory />
      <Footer />
    </>
  );
};

export default App;
