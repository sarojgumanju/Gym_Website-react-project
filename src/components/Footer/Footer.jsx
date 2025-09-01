import { Sociallink } from "../../constants/Sociallink";
import { logo } from "../../images";
import { Navlnks } from "../../constants/Navlinks";

const footer = () => {
  console.log(Sociallink)
  return (
    <footer className="bg-gray-100 dark:bg-gray-400">
      <div className="container">
        <div className="grid sm:grid-cols-3 items-center">
          <div className="flex items-center justify-center gap-3">
            <img src={logo} alt="logo" className="w-16" />

            <div className="flex gap-3">
              {Sociallink.map(({ icon:Icon, href }, index) => (
              <a key={index} href={href} target="_blank" rel="noopener noreferrer">
                <Icon className="text-2xl hover:text-primary duration-500" /> 
              </a>
            ))}
            </div>
          </div>
          <div className="hidden sm:block">9861250274</div>
          <ul className="hidden sm:flex gap-7 items-center">
            {Navlnks.map((data) => (
              <li key={data.id} className="py-4">
                <a
                  href={data.link}
                  className="hover:text-primary 
                             font-display capitalize
                             duration-500 cursor-pointer"
                >
                  {data.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default footer;
