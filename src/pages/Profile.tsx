import React from 'react'
import profileIcon from '/percy-icon.svg'

type Props = {}

const Profile = (props: Props) => {
  return (
    <div className='w-9/10 mx-auto mt-5 mb-20'>
        <div className='grid grid-cols-2'>
            <div className='flex' >
                <div className='w-25 h-25 bg-amber-400 rounded-full flex justify-center items-center'>
                    <img
                        className='w-9/10 h-9/10'
                        src={profileIcon}
                        alt="profilePhoto"
                    />
                </div>
                <div className='ml-4 my-auto'>
                    <h1 className='text-2xl font-bold font-heading'>Имя пользователя</h1>
                    <h3>номер</h3>
                </div>
            </div>
            <div>
                
            </div>

        </div>
    </div>
  )
}

export default Profile