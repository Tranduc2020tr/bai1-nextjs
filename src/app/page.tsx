import Image from "next/image";

export default function Home() {
  return (
   <div>
    <main>
        <div className="banner-header">
          <div className="banner-info-center">
            <div className="banner-center">
              <div className="info-header">
                <h1>Find Your</h1>
                <h2>Dream Home</h2>
                <p>
                  Explore our curated selection of exquisite properties
                  meticulously tailored to your unique dream home vision
                </p>
                <button>Sign Up</button>
              </div>
              <div className="slideshow">
                <div className="anh-header">
                  <img src="img/hero image 1.png" alt="" />
                  <img
                    src="https://png.pngtree.com/png-clipart/20240619/original/pngtree-modern-villa-house-design-illustration-png-image_15367074.png"
                    alt=""
                  />
                  <img
                    src="https://png.pngtree.com/png-clipart/20240921/original/pngtree-sustainable-modern-mansions-eco-friendly-luxury-png-image_16056355.png"
                    alt=""
                  />
                </div>
              </div>
            </div>

            <div className="menu-header-bottom">
              <div className="input1">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  
                >
                  <rect width="24" height="24" fill="url(#pattern0_1_113)" />
                  <defs>
                    <pattern
                      id="pattern0_1_113"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        href="#image0_1_113"
                        transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                      />
                    </pattern>
                    <image
                      id="image0_1_113"
                      width="96"
                      height="96"
                      preserveAspectRatio="none"
                      href="data:image/png;base64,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"
                    />
                  </defs>
                </svg>

                <input type="text" placeholder="Location" />
              </div>
              <div className="input1">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11 12.3332C10.4696 12.3332 9.96086 12.5439 9.58579 12.919C9.21071 13.294 9 13.8027 9 14.3332V19.0172H13V14.3332C13 13.8027 12.7893 13.294 12.4142 12.919C12.0391 12.5439 11.5304 12.3332 11 12.3332Z"
                    fill="#695346"
                  />
                  <path
                    d="M11.892 3.55545C11.6472 3.33508 11.3294 3.21313 11 3.21313C10.6706 3.21313 10.3528 3.33508 10.108 3.55545L3.66206 9.35692C3.24064 9.73621 3 10.2765 3 10.8435V16.8861C3 17.4519 3.22476 17.9945 3.62484 18.3946C4.02492 18.7947 4.56754 19.0195 5.13333 19.0195H7.66667V14.3335C7.66667 13.4494 8.01786 12.6016 8.64298 11.9764C9.2681 11.3513 10.1159 11.0001 11 11.0001C11.8841 11.0001 12.7319 11.3513 13.357 11.9764C13.9821 12.6016 14.3333 13.4494 14.3333 14.3335V19.0175H16.8667C17.4325 19.0175 17.9751 18.7927 18.3752 18.3926C18.7752 17.9925 19 17.4499 19 16.8841V10.8417C19 10.2746 18.7593 9.73419 18.3377 9.3549L11.892 3.55545Z"
                    fill="#695346"
                  />
                </svg>

                <input type="text" placeholder="Type" />
              </div>
              <div className="input1">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                     fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.7 19.4C12.5636 19.4 12.5544 19.2031 12.6872 19.172C16.5345 18.2731 19.3999 14.8212 19.3999 10.7C19.3999 6.5788 16.5345 3.12694 12.6872 2.22801C12.5544 2.19698 12.5636 2 12.7 2C17.5049 2 21.3999 5.89511 21.3999 10.7C21.3999 15.5049 17.5049 19.4 12.7 19.4Z"
                    fill="#695346"
                  />
                  <path
                     fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.7 19.4C13.5049 19.4 17.4 15.5049 17.4 10.7C17.4 5.89512 13.5049 2 8.7 2C3.89512 2 0 5.89512 0 10.7C0 15.5049 3.89512 19.4 8.7 19.4ZM9.68615 4.47692C9.68615 4.21353 9.47263 4 9.20923 4C8.94583 4 8.73231 4.21353 8.73231 4.47692V5.48825C8.34428 5.53257 7.99351 5.64059 7.68 5.81231C7.25744 6.03914 6.92718 6.36318 6.68923 6.78443C6.45538 7.20105 6.33846 7.69406 6.33846 8.26344C6.33846 8.85597 6.44718 9.34666 6.66462 9.73551C6.88615 10.1244 7.1959 10.4507 7.59385 10.7146C7.9918 10.9738 8.45538 11.2122 8.98462 11.4298C9.32513 11.5686 9.5959 11.7145 9.79692 11.8672C10.0021 12.02 10.1477 12.1936 10.2338 12.388C10.3241 12.5824 10.3692 12.8116 10.3692 13.0754C10.3692 13.3347 10.32 13.5661 10.2215 13.7698C10.1272 13.9689 9.98359 14.1239 9.79077 14.235C9.60205 14.3461 9.3641 14.4017 9.07692 14.4017C8.90051 14.4017 8.72615 14.3739 8.55385 14.3184C8.38154 14.2628 8.22564 14.1679 8.08615 14.0337C7.94667 13.8948 7.8359 13.7096 7.75385 13.4782C7.72387 13.3936 7.69937 13.301 7.68034 13.2004C7.61878 12.8748 7.36214 12.6033 7.03077 12.6033H6.6C6.26863 12.6033 5.99477 12.8728 6.03153 13.2021C6.07141 13.5594 6.1491 13.8759 6.26462 14.1517C6.44103 14.5683 6.67692 14.9039 6.97231 15.1585C7.27179 15.4085 7.6041 15.5891 7.96923 15.7002C8.18523 15.7659 8.40267 15.8122 8.62154 15.839V16.7262C8.62154 16.9879 8.83369 17.2 9.09538 17.2C9.35708 17.2 9.56923 16.9879 9.56923 16.7262V15.8389C9.95186 15.7939 10.2985 15.6944 10.6092 15.5405C11.0482 15.3229 11.3887 15.0058 11.6308 14.5892C11.8769 14.1725 12 13.6633 12 13.0615C12 12.4736 11.8913 11.9876 11.6738 11.6034C11.4564 11.2191 11.1508 10.8951 10.7569 10.6312C10.3631 10.3628 9.89949 10.1174 9.36615 9.89521C9.00923 9.73782 8.7282 9.58275 8.52308 9.42998C8.32205 9.27722 8.17846 9.10826 8.09231 8.92309C8.01026 8.7333 7.96923 8.51341 7.96923 8.26344C7.96923 8.00421 8.00821 7.77507 8.08615 7.57601C8.16821 7.37696 8.29538 7.21957 8.46769 7.10384C8.6441 6.98811 8.86769 6.93025 9.13846 6.93025C9.32718 6.93025 9.49538 6.96959 9.64308 7.04829C9.79487 7.12699 9.9241 7.24503 10.0308 7.40242C10.1374 7.55518 10.2195 7.74266 10.2769 7.96486C10.2908 8.01852 10.303 8.07408 10.3135 8.13152C10.3732 8.45747 10.6317 8.72867 10.9631 8.72867H11.3877C11.7191 8.72867 11.9928 8.45907 11.9547 8.12989C11.9221 7.84827 11.8654 7.58726 11.7846 7.34687C11.6533 6.93951 11.4626 6.59695 11.2123 6.3192C10.9662 6.04145 10.6687 5.83083 10.32 5.68732C10.1234 5.60282 9.91212 5.54241 9.68615 5.50612V4.47692Z"
                    fill="#695346"
                  />
                </svg>

                <input type="text" placeholder="Price Range" />
              </div>
              <div className="sign-up-bottom"><button>Sign up</button></div>
            </div>
          </div>
        </div>

        <div className="header-bottom">
          <div className="anh-header-bottom1">
            <img src="img/Mask group.png" alt="" />
          </div>

          <div className="info-header-bottom">
            <div className="info-top">
              <h1>We Help You To Find Your Dream Home</h1>
              <p>
                From cozy cottages to luxurious estates, our dedicated team
                guides you through every step of the journey, ensuring your
                dream home becomes a reality
              </p>
            </div>
            <div className="info-header-bottom1">
              <div className="info-post">
                <h1>8K+</h1>
                <p>Houses Available</p>
              </div>

              <div className="info-post">
                <h1>6K+</h1>
                <p>Houses Sold</p>
              </div>

              <div className="info-post">
                <h1>2K+</h1>
                <p>Trusted Agents</p>
              </div>
            </div>
          </div>
        </div>

        <div className="header-bottom1">
          <div className="info-header-bottom-center">
            <h1>Why Choose Us</h1>
            <p>
              Elevating Your Home Buying Experience with Expertise, Integrity,
              <br />
              and Unmatched Personalized Service
            </p>
          </div>

          <div className="info-header-bottom-center1">
            <div className="post-center">
              <img src="img/map pin.png" alt="" />
              <h3>Expert Guidance</h3>
              <p>
                Benefit from our team's seasoned expertise for a smooth buying
                experience
              </p>
            </div>

            <div className="post-center">
              <img src="img/service.png" alt="" />
              <h3>Expert Guidance</h3>
              <p>
                Benefit from our team's seasoned expertise for a smooth buying
                experience
              </p>
            </div>

            <div className="post-center">
              <img src="img/document.png" alt="" />
              <h3>Expert Guidance</h3>
              <p>
                Benefit from our team's seasoned expertise for a smooth buying
                experience
              </p>
            </div>

            <div className="post-center">
              <img src="img/Clip path group.png" alt="" />
              <h3>Expert Guidance</h3>
              <p>
                Benefit from our team's seasoned expertise for a smooth buying
                experience
              </p>
            </div>
          </div>
        </div>
        <div className="container-main">
          <div className="tieude-main">
            <h1>Our Popular Residences</h1>
          </div>
          <div className="produce-sp">
            <div className="sp">
              <div className="property-card">
                <img src="img/Group 11.png" alt="Property Image" />
                <div className="property-info">
                  <p>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      
                    >
                      <rect
                        width="24"
                        height="24"
                        fill="url(#pattern0_1_113)"
                      />
                      <defs>
                        <pattern
                          id="pattern0_1_113"
                          patternContentUnits="objectBoundingBox"
                          width="1"
                          height="1"
                        >
                          <use
                            href="#image0_1_113"
                            transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                          />
                        </pattern>
                        <image
                          id="image0_1_113"
                          width="96"
                          height="96"
                          preserveAspectRatio="none"
                          href="data:image/png;base64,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"
                        />
                      </defs>
                    </svg>
                    Location: Palo Alto, California
                  </p>
                  <div className="property-info1">
                    <p>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        
                      >
                        <rect
                          width="24"
                          height="24"
                          fill="url(#pattern0_1_118)"
                        />
                        <defs>
                          <pattern
                            id="pattern0_1_118"
                            patternContentUnits="objectBoundingBox"
                            width="1"
                            height="1"
                          >
                            <use
                              href="#image0_1_118"
                              transform="scale(0.0104167)"
                            />
                          </pattern>
                          <image
                            id="image0_1_118"
                            width="96"
                            height="96"
                            preserveAspectRatio="none"
                            href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAEAElEQVR4nO2cz2sUMRTHU4VWbyKoqIWCzuaNi6CyybbFQ09KpZ1kCg6CUhVB70JB1EIrvRSkoAcRqseC/gPqwYOgrRcRaQURf+K5osda2rKSbkWok93uurNJZt4H3qWUmffeN/uSmbwMIQiCIAiCIAiCIAiCIAiCIAiCIAiCIOlhoHvfzpD7/SHzL0lOr9hgyhflU3TY20HSSBSRzZLDeclhWnBYkRxKNppgsCw4vAi4f26EkE0kDQQFelRw+tZ0cmWtYnA6F3K/m7iM4HBGMlgwnUxZvwiLgsEF4iLqZ2w6gbJhQuQuEgfLzqLpxMnG2S9nypGacKvVfMHhk2QwKRiMW2L3BIfPFUVgMOvExLy22tEFMi8KcJIQ0kLso0UUIRKMftcOnGLuLLEdtdTUJb+v80COWE7IfaoTQTB4Tmx/yNKt89dGvhNIRk9pBFi2+mFNPU3qar6lZUdHi2TwRVOG+oitlF8vxE5gk8QxBIP7zi1JBYfheAHoGHEMyeiY5tc8TGxFchjVTMCjxDGki7E46XSaYnHS6TTF4qTTaYrFSafTFEu9TodF/7hkMFRt12qg4O+u5oP6n6q7bQyG1D2TiMUo9TgtGZ2q8O5o/XL2Rz+jXHetsJArCg4/a7jeVCNjMU6tTodq5G80WX9tWnd/welMrdcLCv6xRsRiBRWcfhpXCgSHR7UmrLzPEF9a6tmDKPsQdz3ls0MCBEfynuD0WR0juuSSqRjDgref2EJPT8cWyWBCMrpkOjmyWcbokuD0Zq/ntRlNftB5cJfk9LXxhHBjQrwy9no66spvl5y+N54EbtYEg3fyUMc2E+/Ln5gOXlpiaiJv6n6HZHSwolMMFlZXFwwmLNhwH/8fW42Bw2PVGVFFiNNNbDOk3yo48mAjT6yuIY7AHsHhob4U0a9N6ZrQbTuWjd4iKUcyelsXf8joiWY4cFdTdmbVr4OknKjc9zSnmQvuJO6ASnS8AHSQZIRA03YpGLxJ/Oa6npm+rtxekhEGil67pgzNJ35zXd9PFsrPuvMOcSVohSSNbgIiGUOaygMKUAYFMAwKYBgUwDAogGFQAMOgAIZBAQyDAhgGBTAMCmAYFMAwKIBhrBMgyudbSUbo9bw26wSQDK5lQYQon28VHK7bJwBaqSkCqNPimGzQtKbAcvICqC+d4GgvaRoTPiQugORwAwUAXXPWSOICRF3tWwWjL1EEWLchT2dUbhIX4I8I5dMw9GOW5wSxGrvKAR1pWvJTcZYqTTFa7VwWYrTauSzEaLVzWYgxYP7VOOfU30lKCGyOUR10ruUAtIsEtsf4z+cGKnwCwFWk7TGq0SAK9LI1oyIBshAjgiAIgiAIgiAIgiAIgpC08htnM50XC6u5IgAAAABJRU5ErkJggg=="
                          />
                        </defs>
                      </svg>
                      6 Rooms
                    </p>
                    <p>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        
                      >
                        <rect
                          width="24"
                          height="24"
                          fill="url(#pattern0_1_123)"
                        />
                        <defs>
                          <pattern
                            id="pattern0_1_123"
                            patternContentUnits="objectBoundingBox"
                            width="1"
                            height="1"
                          >
                            <use
                              href="#image0_1_123"
                              transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                            />
                          </pattern>
                          <image
                            id="image0_1_123"
                            width="96"
                            height="96"
                            preserveAspectRatio="none"
                            href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAHLklEQVR4nO2caYwURRTHG8/giagYFd1k2Xmvd+Ta9HuzCxI3alB0d6p6NpkYxRj9IHww0XhFY+RQI4JEDB5R8D5QExMx0XjFKwqiEkm84xXFhENUFG8UXPN6BmShu6d7dmene7Z+SX3ZTPVWv3/Vq1dVr9qyDAaDwWAwGAwGg8FgMBgMBoPBYDAYBpkZjrNvT1trk+vAFNexz3bJnqEYL9YMV5UKXu79LYdFl+AM18nkpuVaDjFCVcEcy9qrm4A14RWKYJki/EQRbtOMvXGLYvxWEbyoGG/VBGcVO7IjjSg+FIvW3trJnKkYH1GMm6oxdiRBREiCVYpgjttuO0NejG4HjtAEN2iGdbUyug4rhO8rgou6HeeAISVG0Wk+VDPcrBh+rYvheQ9XtUkxXF3sGD3canQ04zmaYEO9ja59XRR8rQnzViNSzGYP0gSP9q+nwnrF8LpmfFwxLFEMCxXh/PJoWqIIHtOEzyvGr6qduMuuaWlDjQZNY47TBB/F7I0/KMLlivASmTBFwDj/c1pLy/4FsseqXOY8RfCAZlgbTwRYVZzYcqSVdhQhSjgY0Rf/rBjuzufsDglHB7otXe2tGUV4fdT2SKdJdeiq2vAYz69Wdi0fKMbpgzXs51jWXnmGadLLK49EfKOzs3MfK20Us9n9FOM7FXrYBjF8LXp7RIbJAq1SJ1EEs620oQgXVOhZy7umjDsszjOLHaOH57n1BIlUZOtBimxFyDwhQmrG07sdsGVhF6utk/FgmdhD2vuXzGNWWigZCf4JiTJukt4X5VndBKwYbpTRFDWyUYR/aMa3NeMil+zOiIIMU4x3hoyC26y0IL07xECLIj0jl+nSjCuqDiX7lu8lVC049tEVt0QYXgpwlxvr6Cqjk2/LtijG7dVOaEVZLzDcN0CG38OVyNohrA0SKQWN3lTsHynGa/0jHdxeyGUmVDY+rqmR8XftCPPD2qEJXg14h+lW0lEMrwX4/WfD6snw1oxP19r4JUPC+rC2iJv0rwuzrKQjK9iAFz8/rF6e4NxoxsOfFMFbmuHJ8nbEEkV4j7dqZlgpi7n+ClDa3vCtO9dKOkH+P98O48PqaYLVwUaDtdL7ZGshykTYQ5lm7eBMxficf3tgXjUuKBUCBBkxbF+lMKl5lGb8N8D498u+TrXt8SZVxjtKZw6wTkLasLDUZRtCQuj0CiBrg6A6eQdODKrnsn34YLVdDmbCR2KKBVCcKQTVkcP2kHonDUa7C7mW0eXFW2+DCgALg+p0O9njQ+p9IyOkZu2d0DRCEV4ZZfJOtQCa4PMK9d6tELms9FJSBsAlyUKs5Pbg9pjHoikWQPy5A1OC6olxoxhBlaIaEWuRRDr5HJzijaAJTSN8D2UmNY+SPKHS82GWInhGE/wSw+iNI4AieCGsrmJ8uErD7DLScIusFfr9nEYUwCs5cMMy4DThQzUynhGgPBdskIgjTERFeEHIitoI0K8R4BV4T3KDwp4zdfz4AyX/U6KgBBi+gVzQTl8Nq6NkHXR6EYs9VSZdRfCZEWCgBCgnz0oGRByBe9pam+RI0juKlEnbO1iHL+TQpV+5QENuBOwQgXCbl73sE0ZWg6Sly1lzLUoqkrWq7l0EmyX7IN8+9qh6v0OqCe7psCyaW4KtmvApOR9IdVJUvQgyrJeDwzAv5hyxXbLTFOG9cmHDZbtbE06WndWujsyxcdMVh7oAHnkHtCL8rs7RTO9AFhm1pb2qTC7xAggSfpZvw/ienum0FoLNlVJfEiHA/7/NTJRjw+DTMExdUZy50Kon3iTq0zDZ5wmq47ZnWjXB4hpuovUOYqnvWkER/OjbsAhxviT0ujn7NNmnl/ODBBgzlQL4ZhpLRkPcZxU7siMl4Vbub8m9Ac9dEX7s5fcTbPaSZutv8GQJoAlf8WtYnuweq4HQjHMTKgDcFfdMOI3opApQytn3FeBDq4HQiRXAaRkT6B8dHNf3t5mcLGA0w2+JWcikXQBBMX7p2zjCpTt+IwuW8kSarIVMQwhAMDvADW2V1D/vBRyc6fcbl+wZVgpItACSJhJ0OFLOjBiWxBdwY7jEJLa/D2HZDcqBS5P2AoWYLjFp7fedjBXD38GnYNLTkvMCbmD05r+3k3gBhNKnaAZuJenGjJpq6VJSIYDs7cg3eQZCgEJMF1Frl5IKAXbeVvGuifZPAB0zaor9+0YVQFA5PDnqxpkiXFAPAzW0AILsamqG3yOOgjWK4TIJZ5Nq0NQJsPMmDMHG2F8+ZHwi8PqrESAeks2gGN+MI4JOV0nuCNiBXDX14m7CLQkwWO+QE2C3UHGxJvwzAYbrHXIC9BGC8brY33Xj5JW6Z0X0h9L3IuBUTXiLfLK43saMXVK0nR6JwqTmUaVvu+E1muBBRfiyZvzU+7zx7qvcuvZ6LxVnhXxcqt42MxgMBoPBYDAYDAaDwWAwGAwGg8FgMBisxPMfcg4Dk5DyaNsAAAAASUVORK5CYII="
                          />
                        </defs>
                      </svg>
                      3,500 sq ft
                    </p>
                  </div>
                </div>
                <div className="price">
                  <div className="sign-up-btn">
                    <button>Sign Up</button>
                  </div>
                  <div className="price1">$2,500,000</div>
                </div>
              </div>
            </div>

            <div className="sp">
              <div className="property-card">
                <img src="img/Group 11.png" alt="Property Image" />
                <div className="property-info">
                  <p>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      
                    >
                      <rect
                        width="24"
                        height="24"
                        fill="url(#pattern0_1_113)"
                      />
                      <defs>
                        <pattern
                          id="pattern0_1_113"
                          patternContentUnits="objectBoundingBox"
                          width="1"
                          height="1"
                        >
                          <use
                            href="#image0_1_113"
                            transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                          />
                        </pattern>
                        <image
                          id="image0_1_113"
                          width="96"
                          height="96"
                          preserveAspectRatio="none"
                          href="data:image/png;base64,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"
                        />
                      </defs>
                    </svg>
                    Beverly Hills, California
                  </p>
                  <div className="property-info1">
                    <p>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        
                      >
                        <rect
                          width="24"
                          height="24"
                          fill="url(#pattern0_1_118)"
                        />
                        <defs>
                          <pattern
                            id="pattern0_1_118"
                            patternContentUnits="objectBoundingBox"
                            width="1"
                            height="1"
                          >
                            <use
                              href="#image0_1_118"
                              transform="scale(0.0104167)"
                            />
                          </pattern>
                          <image
                            id="image0_1_118"
                            width="96"
                            height="96"
                            preserveAspectRatio="none"
                            href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAEAElEQVR4nO2cz2sUMRTHU4VWbyKoqIWCzuaNi6CyybbFQ09KpZ1kCg6CUhVB70JB1EIrvRSkoAcRqseC/gPqwYOgrRcRaQURf+K5osda2rKSbkWok93uurNJZt4H3qWUmffeN/uSmbwMIQiCIAiCIAiCIAiCIAiCIAiCIAiCIOlhoHvfzpD7/SHzL0lOr9hgyhflU3TY20HSSBSRzZLDeclhWnBYkRxKNppgsCw4vAi4f26EkE0kDQQFelRw+tZ0cmWtYnA6F3K/m7iM4HBGMlgwnUxZvwiLgsEF4iLqZ2w6gbJhQuQuEgfLzqLpxMnG2S9nypGacKvVfMHhk2QwKRiMW2L3BIfPFUVgMOvExLy22tEFMi8KcJIQ0kLso0UUIRKMftcOnGLuLLEdtdTUJb+v80COWE7IfaoTQTB4Tmx/yNKt89dGvhNIRk9pBFi2+mFNPU3qar6lZUdHi2TwRVOG+oitlF8vxE5gk8QxBIP7zi1JBYfheAHoGHEMyeiY5tc8TGxFchjVTMCjxDGki7E46XSaYnHS6TTF4qTTaYrFSafTFEu9TodF/7hkMFRt12qg4O+u5oP6n6q7bQyG1D2TiMUo9TgtGZ2q8O5o/XL2Rz+jXHetsJArCg4/a7jeVCNjMU6tTodq5G80WX9tWnd/welMrdcLCv6xRsRiBRWcfhpXCgSHR7UmrLzPEF9a6tmDKPsQdz3ls0MCBEfynuD0WR0juuSSqRjDgref2EJPT8cWyWBCMrpkOjmyWcbokuD0Zq/ntRlNftB5cJfk9LXxhHBjQrwy9no66spvl5y+N54EbtYEg3fyUMc2E+/Ln5gOXlpiaiJv6n6HZHSwolMMFlZXFwwmLNhwH/8fW42Bw2PVGVFFiNNNbDOk3yo48mAjT6yuIY7AHsHhob4U0a9N6ZrQbTuWjd4iKUcyelsXf8joiWY4cFdTdmbVr4OknKjc9zSnmQvuJO6ASnS8AHSQZIRA03YpGLxJ/Oa6npm+rtxekhEGil67pgzNJ35zXd9PFsrPuvMOcSVohSSNbgIiGUOaygMKUAYFMAwKYBgUwDAogGFQAMOgAIZBAQyDAhgGBTAMCmAYFMAwKIBhrBMgyudbSUbo9bw26wSQDK5lQYQon28VHK7bJwBaqSkCqNPimGzQtKbAcvICqC+d4GgvaRoTPiQugORwAwUAXXPWSOICRF3tWwWjL1EEWLchT2dUbhIX4I8I5dMw9GOW5wSxGrvKAR1pWvJTcZYqTTFa7VwWYrTauSzEaLVzWYgxYP7VOOfU30lKCGyOUR10ruUAtIsEtsf4z+cGKnwCwFWk7TGq0SAK9LI1oyIBshAjgiAIgiAIgiAIgiAIgpC08htnM50XC6u5IgAAAABJRU5ErkJggg=="
                          />
                        </defs>
                      </svg>
                      3 Rooms
                    </p>
                    <p>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        
                      >
                        <rect
                          width="24"
                          height="24"
                          fill="url(#pattern0_1_123)"
                        />
                        <defs>
                          <pattern
                            id="pattern0_1_123"
                            patternContentUnits="objectBoundingBox"
                            width="1"
                            height="1"
                          >
                            <use
                              href="#image0_1_123"
                              transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                            />
                          </pattern>
                          <image
                            id="image0_1_123"
                            width="96"
                            height="96"
                            preserveAspectRatio="none"
                            href="data:image/png;base64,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"
                          />
                        </defs>
                      </svg>
                      1,500 sq ft
                    </p>
                  </div>
                </div>
                <div className="price">
                  <div className="sign-up-btn">
                    <button>Sign Up</button>
                  </div>
                  <div className="price1">$850,000</div>
                </div>
              </div>
            </div>

            <div className="sp">
              <div className="property-card">
                <img src="img/Group 11.png" alt="Property Image" />
                <div className="property-info">
                  <p>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      
                    >
                      <rect
                        width="24"
                        height="24"
                        fill="url(#pattern0_1_113)"
                      />
                      <defs>
                        <pattern
                          id="pattern0_1_113"
                          patternContentUnits="objectBoundingBox"
                          width="1"
                          height="1"
                        >
                          <use
                            href="#image0_1_113"
                            transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                          />
                        </pattern>
                        <image
                          id="image0_1_113"
                          width="96"
                          height="96"
                          preserveAspectRatio="none"
                          href="data:image/png;base64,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"
                        />
                      </defs>
                    </svg>
                    Palo Alto, California
                  </p>
                  <div className="property-info1">
                    <p>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        
                      >
                        <rect
                          width="24"
                          height="24"
                          fill="url(#pattern0_1_118)"
                        />
                        <defs>
                          <pattern
                            id="pattern0_1_118"
                            patternContentUnits="objectBoundingBox"
                            width="1"
                            height="1"
                          >
                            <use
                              href="#image0_1_118"
                              transform="scale(0.0104167)"
                            />
                          </pattern>
                          <image
                            id="image0_1_118"
                            width="96"
                            height="96"
                            preserveAspectRatio="none"
                            href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAEAElEQVR4nO2cz2sUMRTHU4VWbyKoqIWCzuaNi6CyybbFQ09KpZ1kCg6CUhVB70JB1EIrvRSkoAcRqseC/gPqwYOgrRcRaQURf+K5osda2rKSbkWok93uurNJZt4H3qWUmffeN/uSmbwMIQiCIAiCIAiCIAiCIAiCIAiCIAiCIOlhoHvfzpD7/SHzL0lOr9hgyhflU3TY20HSSBSRzZLDeclhWnBYkRxKNppgsCw4vAi4f26EkE0kDQQFelRw+tZ0cmWtYnA6F3K/m7iM4HBGMlgwnUxZvwiLgsEF4iLqZ2w6gbJhQuQuEgfLzqLpxMnG2S9nypGacKvVfMHhk2QwKRiMW2L3BIfPFUVgMOvExLy22tEFMi8KcJIQ0kLso0UUIRKMftcOnGLuLLEdtdTUJb+v80COWE7IfaoTQTB4Tmx/yNKt89dGvhNIRk9pBFi2+mFNPU3qar6lZUdHi2TwRVOG+oitlF8vxE5gk8QxBIP7zi1JBYfheAHoGHEMyeiY5tc8TGxFchjVTMCjxDGki7E46XSaYnHS6TTF4qTTaYrFSafTFEu9TodF/7hkMFRt12qg4O+u5oP6n6q7bQyG1D2TiMUo9TgtGZ2q8O5o/XL2Rz+jXHetsJArCg4/a7jeVCNjMU6tTodq5G80WX9tWnd/welMrdcLCv6xRsRiBRWcfhpXCgSHR7UmrLzPEF9a6tmDKPsQdz3ls0MCBEfynuD0WR0juuSSqRjDgref2EJPT8cWyWBCMrpkOjmyWcbokuD0Zq/ntRlNftB5cJfk9LXxhHBjQrwy9no66spvl5y+N54EbtYEg3fyUMc2E+/Ln5gOXlpiaiJv6n6HZHSwolMMFlZXFwwmLNhwH/8fW42Bw2PVGVFFiNNNbDOk3yo48mAjT6yuIY7AHsHhob4U0a9N6ZrQbTuWjd4iKUcyelsXf8joiWY4cFdTdmbVr4OknKjc9zSnmQvuJO6ASnS8AHSQZIRA03YpGLxJ/Oa6npm+rtxekhEGil67pgzNJ35zXd9PFsrPuvMOcSVohSSNbgIiGUOaygMKUAYFMAwKYBgUwDAogGFQAMOgAIZBAQyDAhgGBTAMCmAYFMAwKIBhrBMgyudbSUbo9bw26wSQDK5lQYQon28VHK7bJwBaqSkCqNPimGzQtKbAcvICqC+d4GgvaRoTPiQugORwAwUAXXPWSOICRF3tWwWjL1EEWLchT2dUbhIX4I8I5dMw9GOW5wSxGrvKAR1pWvJTcZYqTTFa7VwWYrTauSzEaLVzWYgxYP7VOOfU30lKCGyOUR10ruUAtIsEtsf4z+cGKnwCwFWk7TGq0SAK9LI1oyIBshAjgiAIgiAIgiAIgiAIgpC08htnM50XC6u5IgAAAABJRU5ErkJggg=="
                          />
                        </defs>
                      </svg>
                      6 Rooms
                    </p>
                    <p>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        
                      >
                        <rect
                          width="24"
                          height="24"
                          fill="url(#pattern0_1_123)"
                        />
                        <defs>
                          <pattern
                            id="pattern0_1_123"
                            patternContentUnits="objectBoundingBox"
                            width="1"
                            height="1"
                          >
                            <use
                              href="#image0_1_123"
                              transform="translate(-0.0833333 -0.0833333) scale(0.0121528)"
                            />
                          </pattern>
                          <image
                            id="image0_1_123"
                            width="96"
                            height="96"
                            preserveAspectRatio="none"
                            href="data:image/png;base64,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"
                          />
                        </defs>
                      </svg>
                      4,000 sq ft
                    </p>
                  </div>
                </div>
                <div className="price">
                  <div className="sign-up-btn">
                    <button>Sign Up</button>
                  </div>
                  <div className="price1">$3,700,000</div>
                </div>
              </div>
            </div>
          </div>

          <div className="danhgia">
            <div className="post-all1">
              <div className="tieude-danhgia">
                <h1>
                  What People Say <br />
                  About Dwello
                </h1>
              </div>
              <div className="review-viewport">
                <div className="post-all" id="track">
                  <div className="post1">
                    <img src="img/Group 15.png" alt="" />
                    <div className="avatar">
                      <div className="avatar1">
                        <div className="img-avatar">
                          <img src="img/Mask group (2).png" alt="" />
                        </div>
                        <div className="info-avatar">
                          <h3>Sarah Nguyen</h3>
                          <div className="info-avatar1">
                            <p>San Francisco</p>
                            <p className="sao">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M7.23915 1.34164C7.47864 0.604591 8.52136 0.604592 8.76085 1.34164L10.0655 5.35704C10.1726 5.68666 10.4798 5.90983 10.8264 5.90983H15.0484C15.8234 5.90983 16.1456 6.90152 15.5186 7.35704L12.1029 9.8387C11.8226 10.0424 11.7052 10.4035 11.8123 10.7331L13.117 14.7485C13.3565 15.4856 12.5129 16.0985 11.8859 15.643L8.47023 13.1613C8.18984 12.9576 7.81016 12.9576 7.52977 13.1613L4.11407 15.643C3.48709 16.0985 2.64351 15.4856 2.88299 14.7485L4.18768 10.7331C4.29478 10.4035 4.17745 10.0424 3.89706 9.8387L0.481353 7.35704C-0.145618 6.90152 0.176603 5.90983 0.951581 5.90983H5.17363C5.52021 5.90983 5.82737 5.68666 5.93447 5.35704L7.23915 1.34164Z"
                                  fill="#FFC71E"
                                />
                              </svg>
                              5.0
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="baiviet">
                        Dwello truly cares about their clients. They listened to
                        my needs and preferences and helped me find the perfect
                        home in the Bay Area. Their professionalism and
                        attention to detail are unmatched.
                      </p>
                    </div>
                  </div>

                  <div className="post1">
                    <img src="img/Group 15.png" alt="" />
                    <div className="avatar">
                      <div className="avatar1">
                        <div className="img-avatar">
                          <img src="img/Mask group (2).png" alt="" />
                        </div>
                        <div className="info-avatar">
                          <h3>Sarah Nguyen</h3>
                          <div className="info-avatar1">
                            <p>San Francisco</p>
                            <p className="sao">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M7.23915 1.34164C7.47864 0.604591 8.52136 0.604592 8.76085 1.34164L10.0655 5.35704C10.1726 5.68666 10.4798 5.90983 10.8264 5.90983H15.0484C15.8234 5.90983 16.1456 6.90152 15.5186 7.35704L12.1029 9.8387C11.8226 10.0424 11.7052 10.4035 11.8123 10.7331L13.117 14.7485C13.3565 15.4856 12.5129 16.0985 11.8859 15.643L8.47023 13.1613C8.18984 12.9576 7.81016 12.9576 7.52977 13.1613L4.11407 15.643C3.48709 16.0985 2.64351 15.4856 2.88299 14.7485L4.18768 10.7331C4.29478 10.4035 4.17745 10.0424 3.89706 9.8387L0.481353 7.35704C-0.145618 6.90152 0.176603 5.90983 0.951581 5.90983H5.17363C5.52021 5.90983 5.82737 5.68666 5.93447 5.35704L7.23915 1.34164Z"
                                  fill="#FFC71E"
                                />
                              </svg>
                              5.0
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="baiviet">
                        Dwello truly cares about their clients. They listened to
                        my needs and preferences and helped me find the perfect
                        home in the Bay Area. Their professionalism and
                        attention to detail are unmatched.
                      </p>
                    </div>
                  </div>

                  <div className="post1">
                    <img src="img/Group 15.png" alt="" />
                    <div className="avatar">
                      <div className="avatar1">
                        <div className="img-avatar">
                          <img src="img/Mask group (2).png" alt="" />
                        </div>
                        <div className="info-avatar">
                          <h3>Sarah Nguyen</h3>
                          <div className="info-avatar1">
                            <p>San Francisco</p>
                            <p className="sao">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M7.23915 1.34164C7.47864 0.604591 8.52136 0.604592 8.76085 1.34164L10.0655 5.35704C10.1726 5.68666 10.4798 5.90983 10.8264 5.90983H15.0484C15.8234 5.90983 16.1456 6.90152 15.5186 7.35704L12.1029 9.8387C11.8226 10.0424 11.7052 10.4035 11.8123 10.7331L13.117 14.7485C13.3565 15.4856 12.5129 16.0985 11.8859 15.643L8.47023 13.1613C8.18984 12.9576 7.81016 12.9576 7.52977 13.1613L4.11407 15.643C3.48709 16.0985 2.64351 15.4856 2.88299 14.7485L4.18768 10.7331C4.29478 10.4035 4.17745 10.0424 3.89706 9.8387L0.481353 7.35704C-0.145618 6.90152 0.176603 5.90983 0.951581 5.90983H5.17363C5.52021 5.90983 5.82737 5.68666 5.93447 5.35704L7.23915 1.34164Z"
                                  fill="#FFC71E"
                                />
                              </svg>
                              5.0
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="baiviet">
                        Dwello truly cares about their clients. They listened to
                        my needs and preferences and helped me find the perfect
                        home in the Bay Area. Their professionalism and
                        attention to detail are unmatched.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="button-bottom-main">
              <div className="button-bottom-main1" id="prev">
                <svg
                  width="11"
                  height="19"
                  viewBox="0 0 11 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 9.48523L9.48528 0.999948"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9.48529 17.6776L1.00001 9.19233"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="button-bottom-main1" id="next">
                <svg
                  width="11"
                  height="19"
                  viewBox="0 0 11 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.48529 9.48523L1.00001 0.999948"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M1 17.6776L9.48528 9.19233"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="container-footer">
          <div className="footer-center">
            <h1 className="h1-footer">
              Do You Have Any Questions? <br />
              Get Help From Us
            </h1>
            <div className="info-footer-center">
              <div className="info-footer-center1">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  
                >
                  <rect width="26" height="26" fill="url(#pattern0_1_231)" />
                  <defs>
                    <pattern
                      id="pattern0_1_231"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        href="#image0_1_231"
                        transform="scale(0.0104167)"
                      />
                    </pattern>
                    <image
                      id="image0_1_231"
                      width="96"
                      height="96"
                      preserveAspectRatio="none"
                      href="data:image/png;base64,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"
                    />
                  </defs>
                </svg>

                <p>Chat live with our support team</p>
              </div>
              <div className="info-footer-center1">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 26 26"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  
                >
                  <rect width="26" height="26" fill="url(#pattern0_1_231)" />
                  <defs>
                    <pattern
                      id="pattern0_1_231"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        href="#image0_1_231"
                        transform="scale(0.0104167)"
                      />
                    </pattern>
                    <image
                      id="image0_1_231"
                      width="96"
                      height="96"
                      preserveAspectRatio="none"
                      href="data:image/png;base64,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"
                    />
                  </defs>
                </svg>

                <p>Browse our FAQ</p>
              </div>
            </div>
          </div>

          <div className="input-footer-bottom">
            <div className="input-bottom">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                
              >
                <rect
                  x="1"
                  y="1"
                  width="22"
                  height="22"
                  fill="url(#pattern0_1_234)"
                />
                <defs>
                  <pattern
                    id="pattern0_1_234"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      href="#image0_1_234"
                      transform="scale(0.0104167)"
                    />
                  </pattern>
                  <image
                    id="image0_1_234"
                    width="96"
                    height="96"
                    preserveAspectRatio="none"
                    href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADqUlEQVR4nO2cPWhUQRSFBwUFQbsUCmqjFomYnbshRbIzwS5FFLNzHxEES1tLS1tF/NfC1tJKsNBC+4iFQkivBO1NIhYmRGazqyGQn92Zt3fm7fngwhLY3XfPuTPnkUmeUgAAAAAAAAAAAAAAAAAAANtwk6MjztJTZ2nRGVplSxuDXM7QaluLJ0WjNlzawExPnzncFn5dumlOtFraGP3YaxVV/GJ4+BBb/U66Qc6knKG3XrNoBrClB9JNcXal70URf65x4Zwzek2+IcqqvGZNWzsbYfr1PelmONNyhu6GG2Dok3QjnGk5qz8GG9Bs1K+woSXpZji3MrTktVMxmKnXj7ChO8gC2sfU07oz9OLa+PgxFZtiarTml5X4dNlk60th6uOqTG4rdaCwdIOtXk6g4Y00Sv9yVt8qiuKg6hdXJ/QJNvqVfPMkLf6b5kV9WknRtPqSs/rbAAr/g23tukqBQQppV2bIhlL1kHaGPpcestvxe1wxWT812CGtuw7ZWVM/7gy9VKG0nV/t9gKqE9K6q5DtDKCz+qd/vwoldAnmGtLO0vduQ3Z2sjbKVs9v/RwVyk4hdHli4mgVQ9r1ELKd/tjoP9s/T4Wy24QUjRpXKaRdDyvcNWiGDX3d6TNVKHtfeG8h3dkjOfOQ3euzVShlNZBOSOtSB0iFUvYSbgqFdKyQTcqAHELaRQ7Z5AxIOaRdCSGbrAFphbQuLWQzMKD3kHYRBJAeABVKvCnsb0g7H7JT9aLskM3KgH6EtAsI2TJuAlQosS+ozJB2AiGbrQFx92gtFrIVMIC8gMuFpZvdCDhnxk6ypde+/Ov9vs9/h/+ufp1XqDwMoL6cOJURspUygHsM6ZR/HR588f2+YA4IaYmQrawB3GNI9ztkB8AA6uouJ7XzhooYQPsK6RRP3CplALf/88RZ/bBo1Ib+Cd+oDfmfpXjmXDkD+L8RvzdvKfX85mv5axooAziTggEWBohPIWMFyAvB2ILkxWCBQgZYGCA+hYwVIC8EYwuSF4MFChlgYYD4FDJWgLwQjC1IXgwWKGSAhQHiU8hYAfJCcK5bkDO0It0EZ1r+XDrcAEuL0o1wrmX0QoQVoB+JN2LzLGfofrABs1Nj51M87ObEq/XHA5OjI8EGtFfBc+mGOLPyz5JWsfCP4XVWf5BuivOp91EfXdwxga1+hu2Idpl6vdZ6inps8bfi97XWs6SNXsAtKvmtZsVr4TWJtucDAAAAAAAAAAAAAAAAAEBVib/Vtd+sMjHpDQAAAABJRU5ErkJggg=="
                  />
                </defs>
              </svg>

              <input type="text" placeholder="Enter your email address..." />
            </div>
            <button>Submit</button>
          </div>
        </div>
      </main>
   </div>
  );
}
