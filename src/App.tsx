import { MenuList } from "./components/Menu";
import { OrderProvider } from "./context/OrderProvider";
import { Footer } from "./layout/Footer";
import { Header } from "./layout/Header";


function App() {
  return (
    <OrderProvider>
      <Header />
      <MenuList />
      <Footer />
    </OrderProvider>
  );
}

export default App;
