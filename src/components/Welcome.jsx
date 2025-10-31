import Footer from "./Footer";
import WelcomeMenu from "./WelcomeMenu";

function Welcome() {
  return (
    <div>
      <WelcomeMenu />

      <img
        src="https://cdn.iveybusinessjournal.com/wp-content/uploads/2006/03/iStock_000012204568_Large.jpg"
        alt="Restaurant Banner"
        className="w-full mt-2 h-auto object-cover rounded-b-lg shadow-md"
      />

      <Footer />
    </div>
  );
}

export default Welcome;