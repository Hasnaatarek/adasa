
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Blogs from './pages/Blogs';
import NotFound from './pages/NotFound';
import Navbar from './components/Navbar';
import Layout from "./components/Layout";


const router = createBrowserRouter([
    {path: '', element: <Layout/>, children:[
      {index: true, element: <Home/>},
      {path: 'blog', element: <Blogs />},
      {path: 'about', element: <About />},
      {path: '*', element: <NotFound />}
    ]}
])


export default function App() {
  return (
      <>
        <RouterProvider router={router}/>
      </>
    )
}
