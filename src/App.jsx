import { Provider } from 'react-redux'
import './App.css'
import Body from './componenets/Body'
import Header from './componenets/Header'
import store from "./util/store"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Watch from './componenets/Watch'
import MainContainer from './componenets/MainContainer'
import SearchResult from './componenets/SearchResult'
function App() {

  const appRouter=createBrowserRouter([
    {
      path:"/",
      element:<Body/>,
      children:[{
        path:"/",
        element:<MainContainer/>,

      },
       {
      path:"watch",
      element:<Watch/>
    },
    {
      path:"results",
      element:<SearchResult/>
    }

    
    
    ]

    },
   

  ]

  )

  


   return (
    <>
    <Provider store={store}>
    <div>
     
     
     <RouterProvider router={appRouter}/>
     </div>
     
     </Provider>
    </>
  )
}

export default App
