import React from 'react';

// const VerifyCode = () => {
export default function Verifycode() {
    return (
        <>
            <div className="min-h-screen bg-[#0a120b] flex items-center justify-center p-4">
                {/* Main Card Container */}
                <div className="flex flex-col md:flex-row w-full max-w-4xl bg-[#14261a] overflow-hidden shadow-2xl">

                    {/* Left Side: Form Section */}
                    <div className="w-full md:w-[550px] h-[500px] p-10 flex flex-col justify-center items-center text-center">
                        <h2 className="text-white text-3xl font-semibold mb-2">Verify Code</h2>
                        <p className="text-gray-400 text-sm mb-8">
                            An authentication code has been sent to your email.
                        </p>

                        <div className="w-full max-w-xs">
                            <label className="text-gray-400 text-xs mb-4 block">Enter Digital Code</label>

                            {/* OTP Input Boxes */}
                            <div className="flex justify-between  mb-8">
                                {[1, 2, 3, 4, 5, 6].map((index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        maxLength="1"
                                        className="w-8 h-12 bg-transparent border border-gray-700 rounded-md text-center text-white text-xl focus:border-[#10b981] focus:outline-none transition-colors"
                                        placeholder="0"
                                    />
                                ))}
                            </div>

                            {/* Verify Button */}
                            <button className="w-full bg-[#00ff73] hover:bg-[#00e667] text-[#0a120b] font-bold py-3 rounded-xl transition-all duration-300 mb-6">
                                Verify
                            </button>

                            {/* Resend Link */}
                            <p className="text-gray-400 text-sm">
                                Didn't Receive A Code? <span className="text-red-500 cursor-pointer hover:underline">Resend</span>
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Image Section */}
                    <div className="w-full md:w-[400px] bg-white flex items-center justify-center p-8">
                        <img
                            src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAPEg8QEBIVEA8VFhAVDw8PEBAQEA8VFREWFxURFRUYHSggGBolGxUVITMhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGi8lHyUtLS0rLS0tLy0tKy0tLTUtLS0rLS0tLS0tLS0tLy0tLS0tLS0tLS0tLS0tLS0tLS0tLv/AABEIAOYA2wMBEQACEQEDEQH/xAAbAAEAAwEBAQEAAAAAAAAAAAAABAUGAwECB//EAEsQAAIBAgMEBQcHCAYLAAAAAAABAgMRBCExBRJBUQYiYXGBEzJCkaGx0RRSVGKSweEjM3OCk6Ky8BU0Q1NjhBYkRHJ0lKOzwtLx/8QAGwEBAAMBAQEBAAAAAAAAAAAAAAIDBAEFBgf/xAA2EQEAAQMCAggEBQQCAwAAAAAAAQIDEQQxEiEFEyJBUVJhcTKBkbEUFaHB0TNCcvAGI0Ph8f/aAAwDAQACEQMRAD8A/cQAAAAAAAAAABBxm0Y003dWWspO0V4kuHEZq5QjNWGaxXSVSdoKdVXzlG0ILuvqebf6a0lmcROfZVNzOydgNvJtK+fzKmUvB8fC5p02u02q/p1c/Daf99korXuGxcammT+a9fxNM0zCyJykEXQAAAAAAAAAAAAAAAAAAAAAAAA8bsBRbc21GkrZtvKFOPnTf3LtKtTqbWlo47k+0K6q8MzUpVKzUq7vxjSX5uHhxfaz4bpDpi9qpxnFPgjFEzzqdXBLQ8rOUsI9aCepbRVNM5hGYy64PacqTSm248J+lDv5r2n1PRvTlUYt6jnHj3x7+P3RiqYbLZu0FUSTavwa0kfTzETHFTzhdE5WBFIAAAAAAAAAAAAAAAAAAAAAAAc68bxkuw7G5LH7QpJV1JrN07J8t2WfvR8p/wAlpqi5TV3TH2VRHafdDDSqPdgrv2LvPmtLpbupr4LUZlYiVYtNp5NZNPJpka7dVuqaK4xMIrrY2xU/ylZZejB8frS+B9P0T0PEx12oj2j95/h2KWTx9Sl5arGhLfpJ9WXB80n6STyvx7dX5mts2rd2YtTmFMzGeS7wOJhhqVKpU3tyO7JqEXOXWldWis3qj7Toe1V+Dop75zP6pRMUxlM/04wnCGIfdhavwPS/C1+MfWEutj1+j7j0zoPSjin/AJWoPwtXjH1Otjwn6PtdLKb0w+Lf+Vl8R+GnzR9TrY8JfS6UR+i4z/lZfE5+GnzU/U6z0l9w6UUbrytOvh08lOvQlCF+/Ow/DVd0xPtJ1sd/JdxaeazXBrRmdY9AAAAAAAAAAAAAAAAAAGY29Qt1lrCV++Lyf3PwPJ6e003tJxxvTz+Xerq5Tly2fj3RlfWLtvLj3rtPkOjOkKtFczjNM7x/HrCeV78moVnGvk7LXRO3zl2dp9rFjS6uadRiJxtP8+3qYjdlOkW33id6jQdsPpUqrJ1+cY/U7ePdr5PSnSmc2rU8u+fFTVXxco2VOFwu9KMI5Xy7lxfqPCs26r92m3TvMo47muwitdrJaLsXL3H6NwRRRFFO0Rj6LqUpVGRTcFTxDxFOcaqWGUJKpRst6U28pXt9/gTiaOCYxz8UZiriznkt0ytJ9IBKKkmmk08mmrprk0InGwg9H3aFSlwpVatOF/mp3ivBNLwLr28VeMZQt7Y8FoUpgAAAAAAAAAAAAAAAABB2lQut7wl3EoxMcM7SjMMtWoOm7ej6D/8AF9p+fdL9G1aS7mPgnaf290Y5cnCu24Sp3e5Lz4ptKXY1xMVnU3bVM00VTETvBMZjCH5JLJI5xZ3Qxha4DCeTV2uvLJLkuXefZ9BdGzZp/EXYxM7R4R4+8/b3diFpHJJHuTOZWw+k7nHU2ijglID6QHqArthTW/jI3V1Xm7Xzs4xs7csn6i+7tT7K6N591sULAAAAAAAAAAAAAAHgHoADxoCn2hgXG7S3qb1Wrj8V2/8A0XLdu/RNu7GYlGYUtTBXzg04vm/v4nyes/43dpqzp5zHhPKY/af95IPHGnQtKclvXSTbSzbskr8btI9XozoCizMV3e1V4d0fz7k4hZUqDWbzl7F2L4nt1VZTiH00QSdaUEs3kuLeiA+47QorLe9UZNeux3glzMJtGtGavFprsOTGHXVHB6gM9sF/67j/ANX+KXxNd7+lQpo+OppTIuegAAAAAAAAAAAAAAAAAABBxWy6dRtpypyesqbS3ud00142v2kormHJhSdL8NSpUKVOKs54jDZ5yct2qn1pPPS+pp0uZrmfSfsqu4inHqtZUzIufKpHRA2jGUrxi7WyXfleX73sfMsp5RlGUHD9H4yd5SnJ/Oc5L3HONzhWeGwjocW9LN62eVn429YzmHdlnQq3K0khAZ7YX9ex2fLK31tb378rGq7/AEqFNHxS0xlXAAAAAAAAAAAAAAAAAAAAAM500V4Ydf49F/8AUivvNWl3q9pVXdo91y4GVa8cAKarjKO9lUg83/aR5y7e4q/G6fGOsp+sIZjKzwcci3KSPtLG0ovdlUgpK14uSTXXg813ZlU6uxbmaa64ifdGZh7s+tGWcWpR5p3XaTpuUXI4qJzHolE5WUWSdZfZ2NpUcbjnUko3cVG925O+iSzZpv1RFmiZQtUTVXVENVRrxmrxd/Y/UzJFUTstqpmnd0JIgAAAAAAAAAAAAAAAAAAAUnSqknToyzvGth7Lg71Y6mjTz2p9p+yu7HL5rVozrHy43yIzzjA/NJ4eza5Nr1H51VPDVMT3M2Gg2ftGt1Ib2TTtJpOSyy/lnvWek70zTb4t43xz2WRMqXHxcqlSTbk7vrPV2yv7DxtRdmq7VMznnuhMc2j2EtylT8X65M+v6Kjh0tPz+62jZoKUsj002B2pFfLak3wqSXZ5sGd1lU9XRHo0aKmO3Pe0Ozsb+Upxjq2k12cTDbq7UYX3aOzOWnNrAAAAAAAAAAAAAAAAAAADjPFQWTl72Qm5THenFuqe5WdJJp0qTTunXw2a/SxNOnnMzPpP2U3YxHPxWrKU3hwYza+D3KtRcG3KPapO/wCB+f8ASdmqxqaonaZzHzVzHNW1K0o1KMFa0lUbblaUd1JrdXHUy0Rmia8zmMYQmZiqIdfJEKIqrqimndLDR4enuqEeSSP0TS2urtU0eEQnC2orI1JMDtv+sV3/AIs/4KZXrp7NHt+7XoP7/dpuiezZJfKKiza/JRfCL9Lx93eU6e3jtS7qruexHzaQ1MYAAAAAAAAAAAAAAAAAcMZU3Yvm8kQuTilO3GalNXnYyS2QotuY1xjhYrSWLwif2n8F6jZoJ7VUeks+qp7MS2lOdySh0Aj4zCQqq0lfk+KM2o0tq/Tw3Iy5MZUtbo8rpp5q9m4ptX1szzvyPT7RHL3n+UOF0w+xoxd23J8LmnT9GWLE5ph3hWNLD2PQwmlRR0ZvB7JWIxWJnPOnCs7x+e3TptJ9mRLU2+Pq5naI/dOxe4Ka4jeZawigAAAAAAAAAAAAAAAAAACBtKXmrvf8+0ovTtC+zG8qjFSM8tNLObf/ANi/4zCr+N/cbdBHaq/xlTqvhj3bWpi4UYKU7u9lGMU5Sk+SS1Lbdua5xDHXXFO74W1nww9f9nb7yzqafPCHWT5ZP6Vl9GrfZXxHU0+eP1Osq8svHtSf0at6o/E71VHnj9Tjq8svP6Sn9FrfufEdVR54/U46vLItpVPotX10/iOqo88fqcdXlSsJjI1LrdlCS86E1aS5PtRXct8PPOYSpr4kbYX53H/p1/2YE7vw0e37uUbz7rgoWAAAAAAAAAAAAAAAAAAAqcfUvN9mRluTmprtRilTYyoUS0UwptsQclgezHYS/d5Ov+B6PR+9f+MsmsnlDX1o/lcP+v7kX0f06vkx1fHCPturiFOKpJ7rWsN/S8b71llnyztc8HXfiutp6r4e/GfGN/8A13Zdqz3O+1qmIVODprr3jvbm83fs4but79hdr41PVx1Pxen+4x7/AHdqy8oSr/Js1+U3Xq6jna32t/7zsRe/CY/ux652988Xz3OeHzsSeIaqeV1fm7+9e+7y0tpp2kdBTqYt1ddPaz3/AP3GNtsd/e5TnvcNmSxPlpb6fk+sutv7vnPzb9vPgVaKjVReqm5PZ5438Z258vnnlgpzlMrStiP1I/xM97/xfNyPjn2UmEqzeMxkN5qnFqUoLLelKMVFt6tJRllpmuRXq5xbo9mjTRHa5d60WK3HdOx58VTGzVNETuu8PV34xlzNdM5jLHVTwzh0JIgAAAAAAAAAAAAAAHxVnupvkjlU4jLtMZnCgrz1fExTLdEKfETuyuV0Q8qU96OGfLGYb1qMv/c9LQbV+0sGt3phq8VhPKJWk4Si7xnG14vx1RZbucPqz1U8SI8HiuGIf7OBb1tvyfrKHBV5nnyPFfSH+zgOtt+T9ZOCrzHyLFfSX+zgOtt+T9ZOrq8zz5DifpMvsQHW2/JB1dXmk+QYn6TPwjD4DrqPJB1dXml2wezdxuUpyqTdt6c3du2i7iu5dmvljEJ00RS/PNv7ZeD2nUk03SmpQqJarKm1NdqfsbM+vr4aLftP3ej0dZ6ymvxiY+y1wVXEYxp4eDlTbs6r6tOPO7etuSuzz6Iqr+FpucFr455+Df4Oh5OEIXvZWb5vi/WejTTwxh5NdXFVMuxJEAAAAAAAAAAAAAAAh7TqWilzfsX8opvTywusxzyo8SZpa4VGJyuVrYRMBObr0Itvyaq02lfq7znHO3O0T0NDnNX+MsuuxwU+OYfoiJsb0DwAAAAAMbLoxSx2Mr1KzvTpVHemsvKOVKk0m+C6o1VmLkW5naIn7r9LqqrNNdNO8zDaUKcIRUYJRhFWjGKSjFLgktDkYiMQpqmZnMuh1wAAAAAAAAAAAAAAAAVm1ZdaK7Pv/AzXp5tNiOUq2simV8K6vSuyKyJcaVNRq4f9NS97PQ0f9/8AjLJrJ5U+7bHWYAAAPAAADNYeTWIxzcnu+UglDhfyUbyfPhbxO6urFFEen7rdNT8XukR2goSTT/EwRXiWqbfFDRpm5gegAAAAAAAAAAAAAAAKna+U4933szXviarHwq+bKVyPNHEkDF1vJuFR6U505tdikt72Nm7RTE1TR4xMM2rpngirwltKNWNSKnBqUXmpRd0/EnMTE4llic7Puxx0sB5YBYBYDniK0acXOclCK1lJ2S9Z2KZqnEEzjd+ObT6VzWMxFSj1qM21KLyvZ2jJcmkvayvpCrE02/COfzbdDRmia5755Nl0P2NXxDjisVeFPJ0aPpTXCcuUezj3a5rNnPaqSv34js0t4bGAAAAAAAAAAAAAAAAAVe215j717jPfjZo0/fCoczO04cZzOZSwi4qN0MzGyUM9W2dODbpVJ00+EJWRsp6RvRGJxPvCidFZmc4x7SjypYn6RV+2zv5lc8tP0c/AWvGfq5OOJ/v6v22PzO55Y+jv5fa8Z+r5ccR/f1Pts7+Z3PCPofl9r1+puV/76p9s5+Z3fCPofl9r1+rjWWISyrVPtD8zu+EfR2OjrPr9VXiKdWf5yrNrlvJe1Z+05V0pfmMRiPaEo6OsROec/Nveg/QiPUxGJhaKs6NCS87lKa5co+vk6rdqap460b+oiI4KP99n6QamAAAAAAAAAAAAAAAAAAIG2o3p9zXuZTe+FdYntM5UdjLLdCNKZBLDjKqHcPErgHhkxgy+JYQYMuM8Kcdy4yoJB3KHiracSKUNT0U6Hxg44jExvUydOi/Np8pSXGXZw79NlmxjnUw39Tns07NoamIAAAAAAAAAAAAAAAAAAEHa8uolzfu/lFN6eWF1iO1lnq8DLLbEq7EEJWQjJnHUqijsOSlwidQJROiJXaRFKFZiq5GU4hpeifR/d3cTXXX1pQfofXa+dy5d+muxZx2qmLUX89in5taamMAAAAAAAAAAAAAAAAAAHKvV3V28ESppy5M4VeLlKXW86y0496IXrMzzpW2bsRylXVZJq6MMtsK3ERK5WwjqmcSd6eR1GXZVbHXMOFfEpHJl2IVGLxxHKyKV/wBFOj7qOOIrrqZOlTl6fKcly5Lj3a6bNn+6pk1F/HZpbY2MAAAAAAAAAAAAAAAAAAAOGKxcKXnOz4LVvwJ0W6q9oRqrindCnU3ute9+WhfEY5IZzzcpSOuK/GUN68o5S9ku/t7TPe08V86d2ixqJo5VbfZVyq5tSVmtUzy6ommcS9OnExmHxKSIpOFTEWOO4Q8RtJR4nMuxSrfldSvNU6UZTm9IwTbfb3dp2ImeUOzMUxmW16N9DvJ2q4u06msaKzhDtk/SfZp3mu1p8c6mG9qs8qGwNLGAAAAAAAAAAAAAAAAAACs2ntPc6kM58XqofiabNji7VWym5dxyjdSNNtuTu3q3m2beUcoZt+cvqliXDLWPFfejlVEVO01cKWqykrp5GeaZjlK6JiXGpM7ECBjKanrk1pJar8Cq9Ypuxz38V1m/Vanlt4KTFVJQdpeD4PtR4921VbnFT2LVym5HFSq8TipN2jdt5JJXbb0SXEqwt2aDY3QSpWtUxcnTi81Rhbyj/wB6Wke7N9xpo08zzqZLmriOVDc7M2XQwsdyhTjTXFpXlLtlJ5y8TTTTFOzFXXVXOapTCSAAAAAAAAAAAAAAAAAAAK/a2P8AJLdj+clp9VfOL7FrjnM7KrtzhjEbqKnDi9eZvmWWIKs7HIh2UKrVLYhCZcoYlxd14rgztVEVRzIqmEuGKU1lrxXIzVUTSuiqJc5y7bLi3olzO005JnCjntXD13KnGW9bnGUfGLepZf0fFR24ds6maKs0tJ0F2XQSlWuqldNpXVvIxellzavn4c7+POm6qrn8noXNV1sYjk2B1SAAAAAAAAAAAAAAAAAAAAAyGIr79Wo3rvSVuW67Jew9ainhojDBVOa5y+pzscwkhV6xbTSrmUGpVLYhCZRp1iUQ5lHlimndOz5neCJ3dicPqvj/AC0JU7qNRppcpZcPgVxR1VUT3LM8dOELZGypOcIRj127Jb29na2tlZWv/KO39RE0+hbtTl+rbH2bHDU1COctZy+c/geJcuTXOW6mnhhOK0gAAAAAAAAAAAAAAAAAAAAGc6RbHm28RQV5f2lJazt6UfrdnHv13abUREcFe3dLNetTPapZ+GPUkbpt4ZuJwq1icQjModWqTiEUKtWLIhxCrYglECBB78t98Modj4yXu9ZVZq46pud20e3fPzn9Ihpux1dMW+/effuj5R+sv1noPstU6MK886tRXTdurG+Vu9WdzyNZXE3Jpp2hos09nMtMY1wAAAAAAAAAAAAAAAAAAAAAAAzfSPo35a9ahaFfWUdI1fhLt48ea26bVzR2a9vsz3bHFzjdhKuIlFyhNOM07SjJWafJo9emImMwwzExylHq4gnEOINeuTiBX1ajk7et8kVXYmv/AK42759PD3n7fJfamKP+yd+6PXx9o+626N7Mliq1OjHJPObXoQXnS9WXe0cvXKbNvPht+yFNM3Kufe/bacFFKMVaKSUUtEkrJHzkzmcy9PZ9HAAAAAAAAAAAAAAAAAAAAAAAAAKPpJ0bpY2N/MrpdSql+7JcV7vfp0+pqsz6eCq5aiv3fk22sJXwk3SrRcXwesZL50XxR7tq7Rcp4qZYK7c0ziVVKvctRw60Yym0km22lGKV223kkuLIzOHYh+x9DOjywVK80vlFSzqPXcXCmn2ceb8DwdXqOtq5bRt/L0LVvgj1aIyLQAAAAAAAAAAAAAAAAAAAAAAAAAAIO2NkUcZTdKvHej6L0lB/Oi+DLLV2q3OaZRqoiqMS/Iuk/Q6eBnG1SM6c31Hmp/rK1vUz2bGri7G3NjrtcLddC+h0cLu16zjUrNXpqN3CkmtVfWVuNsvaYNVq5udmnlH3X2rPDzlsTCvAAAAAAAAAAAAAAAAAAB//2Q==" // Replace with your actual 3D image asset
                            alt="Security Illustration"
                            className="w-full h-auto max-w-xs object-contain"
                        />
                    </div>

                </div>
            </div>
        </>
    );
};

// export default VerifyCode;