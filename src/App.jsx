import { FiHome } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { RxPeople } from "react-icons/rx";
import { LuHousePlus } from "react-icons/lu";
import ListItem from "./components/ListItem"
import Input from "./components/Input";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";


const items = [
  {
    icon: <FiHome size={21} color={"white"} />,
    title: "Explore available rental properties",
    desc: "Browse listings based on your preferred location, budget, and property type."
  },
  {
    icon: <IoSearch size={21} color={"white"} />,
    title: "View clearer property information",
    desc: "See property details, photos, amenities, and supporting information before reaching out."
  },
  {
    icon: <RxPeople size={21} color={"white"} />,
    title: "Connect directly with property owners",
    desc: "Reduce unnecessary back and forth and communicate more easily with landlords."
  },
  {
    icon: <LuHousePlus size={21} color={"white"} />,
    title: "List a property",
    desc: "Property owners can upload listings and showcase available spaces to people actively searching."
  },
]

function App() {

  const listItems = items.map((x) => {
    return (
      <ListItem
        key={x.title}
        icon={x.icon}
        title={x.title}
        desc={x.desc}
      />
    )
  })

  return (
    <>
     <Login />
     <Register />
     <Dashboard />
    </>
  )
}

export default App
