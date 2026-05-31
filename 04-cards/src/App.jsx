import React from 'react'
import { Bookmark } from 'lucide-react'
import Cards from './componets/cards'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNHbliDOpYYQdRbXo6Lp5xYKFlxA2AcnCOLA&s",
    companyName: "Google",
    postedDate: "5 days ago",
    jobTitle: "Senior UI/UX Designer",
    postTags: ["Full Time", "Remote"],
    pay: "$115/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp3TbdX5pjOb7LN2i_vhys5NlEIqPL6Gv5bQ&s",
    companyName: "Apple",
    postedDate: "2 weeks ago",
    jobTitle: "Product Manager",
    postTags: ["Full Time","Onsite"],
    pay: "$135/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROfeUVLSnWz2x-gbw3UbXuR9HduQIBY6otig&s",
    companyName: "Meta",
    postedDate: "3 days ago",
    jobTitle: "Software Engineer",  
    postTags: ["Full Time", "Hybrid"],
    pay: "$125/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://images.icon-icons.com/2429/PNG/512/amazon_logo_icon_147320.png",
    companyName: "Amazon",
    postedDate: "5 days ago",
    jobTitle: "Senior UI/UX Designer",
    postTags: ["Full Time", "Remote"],
    pay: "$120/hr",
    location: "Lucknow, India"
  },
  {
    brandLogo: "https://png.pngtree.com/png-vector/20240715/ourmid/pngtree-microsoft-windows-logo-vector-png-image_7057764.png",
    companyName: "Microsoft",
    postedDate: "1 week ago", 
    jobTitle: "Data Scientist",
    postTags: ["Full Time","Onsite"],
    pay: "$118/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTnnilyC9uhoMwsDw1jg9rbek-jeh5a1lUXQ&shttps://static.vecteezy.com/system/resources/previews/042/165/794/non_2x/netflix-logo-transparent-background-free-png.png",
    companyName: "Netflix",
    postedDate: "4 days ago",
    jobTitle: "Content Strategist",
    postTags: ["Part Time", "Remote"],
    pay: "$140/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://toppng.com/uploads/preview/nvidia-logo-vector-11574170524xza1ggbhhk.png",
    companyName: "NVIDIA",
    postedDate: "10 days ago",
    jobTitle: "AI Researcher",
    postTags: ["Full Time", "Hybrid"],
    pay: "$145/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://www.freepnglogos.com/uploads/tesla-logo-png-silver-10.png",
    companyName: "Tesla",
    postedDate: "3 weeks ago",
    jobTitle: "Mechanical Engineer",
    postTags: ["Full Time", "Onsite"],
    pay: "$130/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs3JDrU8bfBWJ4Doig5na73-5gWU6bnqmU-w&s",
    companyName: "Adobe",
    postedDate: "6 days ago",
    jobTitle: "UX Researcher",
    postTags: ["Part Time", "Remote"],
    pay: "$110/hr",
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://www.vhv.rs/dpng/d/453-4533338_oracle-logo-for-website-new-oracle-logo-png.png",
    companyName: "Oracle",
    postedDate: "2 days ago",
    jobTitle: "Cloud Solutions Architect",
    postTags: ["Full Time", "Hybrid"],
    pay: "$112/hr",
    location: "Kolkata, India"
  }
];
console.log(jobOpenings)
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,index){
        return <div key={index}>
          <Cards companyName={elem.companyName} brandLogo={elem.brandLogo} postedDate={elem.postedDate} jobTitle={elem.jobTitle} postTags={elem.postTags} pay={elem.pay} location={elem.location} />
      
          </div>})}
      

    </div>
  )
}

export default App
