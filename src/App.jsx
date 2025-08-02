import React, { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [imgUrl, setImgUrl] = useState('')

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/200/300/?blur=5', {
      responseType: 'blob'
    })
    const url = URL.createObjectURL(response.data)
    setImgUrl(url)
    console.log(url)
  }

  useEffect(() => {
    getData() //use this hook to get data without evenlistner on button to get data
  }, [])

  return (
    <div className='min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center'>
      <button
        className='bg-red-500 text-white font-semibold px-3 py-2 rounded active:scale-90 mb-4'
        onClick={getData}
      >
        Get Data
      </button>
      <div className='p-5 mt-5 bg-green-400'>
        {imgUrl && (
          <img src={imgUrl} alt="Random" className='rounded shadow-lg' />
        )}
      </div>
    </div>
  )
}

export default App