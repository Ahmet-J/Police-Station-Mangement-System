






import { useNavigate } from 'react-router-dom'



const Sidebar = () => {
    const navigate = useNavigate()
  return (
    <div id='d-s'>
        <h1 className='text-xl text-white font-bold text-center py-4'>Police station</h1>
<span className='uppercase text-gray-200 text-xs font-semibold'>menu</span>
        <ul className='mt-12 w-[90%] mx-auto flex flex-col gap-4'>
           
            <li  onClick={() => navigate('/dashboard/case')}> Case</li>
            <li  onClick={() => navigate('/dashboard/Crime')}>Crime</li>
            <li onClick={() => navigate('/dashboard/Detention')}> Detention</li>
            <li onClick={() => navigate('/dashboard/Report')}>Report</li>
          
          
        </ul>
    </div>
  )
  
}

export default Sidebar