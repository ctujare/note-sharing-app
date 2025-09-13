import { useState } from 'react'
import { db, collection, addDoc } from './firebase';
import { nanoid } from 'nanoid';
import { Link } from 'react-router-dom'; 

function Home() {
  const [isLinkReady, setIsLinkReady] = useState(false);
  const [link, setLink] = useState('');
  const [text, setText] = useState('');
  const [linkId, setLinkId] = useState("");

  const handleMessageChange = e => {
    setText(e.target.value)
  }

  const generateLink = async () => {
    if(!text.trim()) return;

    let id = nanoid();

    await addDoc(collection(db, "notes"), {
      id: id,
      message: text,
      created_at: Date.now(),
    }).catch(err => console.log(err));

    setLinkId(id);
    setLink(`${window.location.origin}/${id}`);
    setIsLinkReady(true);
  }

  // useEffect(() => {
  //   getDoc(collection(db, "notes"));
  // })

  return (
    <>
      <div className='bg-amber-100 w-full h-screen text-center'>
        <h2 className='mb-2 font-bold text-5xl text-center'>Note Sharing App</h2>
        <div className='grid grid-cols-1 mx-auto w-2xl'>
          <textarea name="" value={text} onChange={handleMessageChange} className='mx-auto mt-16 p-4 border border-gray-500 rounded-md w-full h-48' placeholder='Write your note here...' id=""></textarea>
          <button onClick={generateLink} className='bg-blue-900 hover:bg-blue-700 mt-4 px-4 py-2 rounded-lg text-white transition-all duration-300 ease-in-out'>Share</button>
        </div>

        {isLinkReady && (
          <div className='m-auto max-w-2xl'>
            <p className='my-4'>Your link is ready to be shared:</p>
            <span className='bg-green-200 p-4 font-mono text-black'>
                <Link to={`/${linkId}`}>{link}</Link></span>
          </div>
        )}


      </div>
    </>
  )
}

export default Home;