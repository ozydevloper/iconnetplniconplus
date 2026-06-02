import Image from "next/image"

const Banner = () => {
    return (
        <div className="min-h-fit w-full mt-17 flex flex-col items-center justify-start">
            <Image src="/banner1.jpg" alt="Banner" width={1400} height={700} className="w-full h-auto" priority/>
        </div>
    )
}


export default Banner