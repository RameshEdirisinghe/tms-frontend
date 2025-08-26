import logo from "../../assets/logo.svg"

const Page404 = () => {
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center bg-background2 text-white gap-4">
            <img src={logo} alt="Logo" className="w-32 h-32 sm:w-40 sm:h-40" />
            <h1 className="text-8xl sm:text-9xl font-extrabold">404</h1>
            <p className="text-gray-400 text-lg sm:text-xl">Oops! Page not found.</p>
        </div>
    )
}

export default Page404
