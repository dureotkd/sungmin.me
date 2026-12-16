import Image from "next/image";
import { CiMobile3 } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { MdAlternateEmail } from "react-icons/md";
import { SiGithub, SiNotion } from "react-icons/si";

function aside() {
  return (
    <aside className="md:max-w-64 mr-md mb-md">
      <div className="flex md:flex-col">
        <div className="md:mr-0 min-w-28 mr-md">
          <Image
            className="md:w-full w-32 rounded-sm"
            src="/face2.jpg"
            alt="컨셉_사진"
            width={200}
            height={200}
          />
          <Image
            className="md:w-full w-32 rounded-sm !hidden"
            src="/image.gif"
            alt="컨셉_사진"
            width={200}
            height={200}
          />
        </div>

        <div className="flex flex-col justify-between md:mt-md">
          <div>
            <h2 className="text-2xl font-semibold">성민</h2>
            <p className="text-silver800">웹 개발자</p>
          </div>

          <div className="md:mt-md mt-sm flex flex-col text-sm">
            <div className="flex items-center text-silver200">
              <IoLocationOutline size={18} />
              <a className="ml-sm text-silver200" href="#">
                Daejeon, Korea
              </a>
            </div>
            <div className="mt-sm flex items-center text-silver200">
              <CiMobile3 size={18} />
              <a className="ml-sm text-silver200" href="#">
                010-5653-9944
              </a>
            </div>
            <a
              className="mt-sm flex items-center gap-2 text-silver200 hover:underline underline-offset-4"
              href="https://happy-kevin.notion.site/1942324c608d4bf491163a37c3a84ad0?source=copy_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiNotion size={18} aria-hidden="true" />
              엔지니어링 위키
            </a>
            <a
              className="mt-sm flex items-center gap-2 text-silver200 hover:underline underline-offset-4"
              href="https://github.com/dureotkd"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiGithub size={18} aria-hidden="true" />
              깃허브
            </a>
            <div className="mt-sm flex items-center text-silver200">
              <MdAlternateEmail size={18} />
              <a className="ml-sm text-silver200" href="#">
                dureotkd123@naver.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default aside;
