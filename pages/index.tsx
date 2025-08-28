// import DenemeZustand from "@/components/DenemeZustand"
import Todos from "@/components/Todos"
import Head from "next/head"

const Home = () => {
  return (
    <>
     <Head>
        <title>Todo App</title>
        <meta name="description" content="Simple CRUD Todo application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <Todos/>
      {/* <DenemeZustand/> */}
            <div className="text-xs mt-2">
        Mehmet Bardakci
      </div>
    </div>
    </>
  )
}

export default Home