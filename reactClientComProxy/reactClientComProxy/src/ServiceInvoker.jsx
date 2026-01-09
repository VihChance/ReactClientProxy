import {useEffect, useState} from 'react'



const ServiceInvoker = () => {

    const [posts,setPosts] = useState([]);
    const [aluno,setAluno] = useState({});

    useEffect( () => {
        fetch("/posts.json")
            .then((response)=> response.json())
            .then((data)=> {
                setPosts(data);
            })
    }, []);

    const ngModel = (list,field,obj,handler,e) => {
        obj[field] = e.target.value;
        handler((list)=>[...list])
    }

    const loadPosts2 = async () => {

        let response = await fetch("/posts2.json",
            {
                    method : "POST",
                    body: JSON.stringify({ posts : posts })
             });

        response
            .json()
            .then( data => {
                setPosts(data)
            });

    }

    const loadAluno1 = async () => {

        let response = await fetch("/api/v1/alunos/1",
            {
                method : "GET",
            });

        response
            .json()
            .then( data => {
                setAluno(data)
            });

    }

  return (
    <>
        <div>
            <h1>POSTS </h1>


            <table>

                <tr>
                    <th>
                        ID
                    </th>
                    <th>
                        TEXT
                    </th>
                </tr>

                {
                    posts.map((p, index) =>
                        // eslint-disable-next-line react/jsx-key
                        <tr>


                            <td><input onChange={(e) => ngModel(posts, "id", p, setPosts, e)} type="text" value={p.id}/>
                            </td>
                            <td><input readOnly={false} type="text" value={p.text}
                                       onChange={(e) => {
                                           p.text = e.target.value;
                                           setPosts((state) => [...state])
                                       }}
                            /></td>
                        </tr>
                    )
                }
            </table>

            <button onClick={() => {
                loadPosts2()
            }}>NEXT POSTS
            </button>


            <button onClick={() => {loadAluno1()}}>
                LoadAluno 1
            </button>

            <h1>NOME: {aluno.nome}</h1>
            <h1>ID: {aluno.id}</h1>


        </div>

    </>
  )
}


export default ServiceInvoker

