import car from '/car1.png'
import wheel from '/wheel.png'

function Car() {
  return (
   <div className='mt-10 flex flex-col'>
  <div className='relative inline-block'>
    <img src={car} alt="" className='w-full' />

    <div className='absolute top-0 left-0 w-full h-full'>
      <div className='flex'>
        <img
          src={wheel}
          alt=""
          className='w-16 h-16 animate-spin ml-3 mt-18'
        />
        <img
          src={wheel}
          alt=""
          className='w-16 h-16 animate-spin ml-38 mt-18'
        />
      </div>
    </div>
  </div>
</div>

  )
}

export default Car