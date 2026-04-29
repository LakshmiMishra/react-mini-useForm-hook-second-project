import{ useForm} from 'react-hook-form'
import './App.css'

function App() {

 // const {register,handleSubmit,reset,formState:{errors,isSubmitting,isSubmitted,isSubmitSuccessful}}=useForm();
  // const onSubmit=async(data)=>{
  //   console.log(data);
  //   await new Promise((resolve)=>setTimeout(resolve,5000));
  //   reset();
  // }


  const {register,handleSubmit,reset,formState:{isSubmitted}}=useForm();
  const filterSearch=async(data)=>{
    console.log(data);
    await new Promise((resolve)=>setTimeout(resolve,3000));
    reset();
  }
  return (
    <>
    <p>Please check the code base to see another form usecase. As of now it is commented</p>
      {/* <section id="center">
        <div className="hero">
      
        </div>
        <div>
          <h3>Employee Onboarding Form with Validation and Submission Status</h3>
        
        </div>
      <form onSubmit={handleSubmit(onSubmit)}>
      {isSubmitSuccessful && <p style={{color:"green"}}>Form submitted successfully!</p>  }
      <div>
        <input placeholder='Emp Name' {...register("name", {required:"Name is required"})}></input>
        {errors && <p style={{color:'red'}}>{errors.name?.message}</p>}
       <input placeholder='Age' {...register("age",{required:"Age is required",min:{value:18,message:"Minimum Age must be 18"}})}></input>
        {errors && <p style={{color:'red'}}>{errors.age?.message}</p>}
        <input placeholder='Emp Email' {...register("email", {required:"Email is required"
          ,pattern:{
            value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message:"Invalid email format"
          }
        })}></input>
        {errors && <p style={{color:'red'}}>{errors.email?.message}</p>}
      </div>
      <button disabled={isSubmitting}>{isSubmitting?"Enrolling...":"Enroll"}</button>
      <button type='button' onClick={()=>reset()}>Reset</button>
      </form>
      </section> */}

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
         
          <h2>Multi-Field Search Form with formState Tracking</h2>
          <h3>Search Filters</h3>
        <form onSubmit={handleSubmit(filterSearch)}>
          <input placeholder='Keyword' {...register("keyword",{required:"Enter Keyword for serach"})}/>
          <select {...register("category")}>
            <option value="">Select Category</option>
            <option value="books">Books</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
          </select>
          {isSubmitted &&<p>Search Executed</p>}
          <button type="submit">Search</button>
        </form>
        </div>
      
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
