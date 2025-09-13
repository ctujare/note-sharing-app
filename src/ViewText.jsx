import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import { db } from "./firebase";

const ViewText = () => {
    const {id} = useParams();
    const [text, setText] = useState("");

    useEffect(() => {
        const fetchText = async () => {
            const q = query(collection(db,'notes'), where('id','==',id));
            const querySnap = await getDocs(q);

            console.log(querySnap);

            if(!querySnap.empty){
                console.log(querySnap.docs[0].data());
                const data = querySnap.docs[0].data();
                setText(data.message);
            }
            else{
                console.log('No such document');
                setText('Note not found');
            }
        }

        fetchText();
    }, [id]);
  return (
    <div className="flex flex-col m-auto w-lg h-screen">
        <div className="mt-3 h-10 text-white header">
            <Link to={'/'} className="bg-blue-500 p-2 rounded-lg">Back</Link>
        </div>
        <p className="bg-green-200 p-3 rounded min-w-lg">{text}</p>
    </div>
  )
}

export default ViewText