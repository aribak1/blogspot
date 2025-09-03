import React, { useEffect, useState } from "react";
import supabase from "../utils/Supabase";
const Admin = () => {
  const [loggedin, setloggedin] = useState(false);
  const [currentuser, setcurrentuser] = useState(null);
  const [loading, setloading] = useState(false);
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [blogdata, setblogdata] = useState({
    title: "",
    content: "",
    para1: "",
    para2: "",
    mainimage: "",
    referimg1: "",
    referimg2: "",
    destination: "",
  });
  const [img, setimg] = useState(null);
  const [img1, setimg1] = useState(null);
  const [img2, setimg2] = useState(null);

  const handlelogin = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();
    if (error || !data) {
      alert(error.message);
      return;
    }
    if (password == data.password_hash) {
      alert("you are loggedin");
      setloggedin(true);
      setcurrentuser(data);
    } else {
      alert("incorrectpassword");
    }
  };
  function emailhandle(e) {
    setemail(e.target.value);
  }
  function passwordhandle(e) {
    setpassword(e.target.value);
  }
  async function handlesubmit(e) {
    e.preventDefault();
    if (!currentuser) {
      alert("Kindly login");
      return;
    }

    setloading(true);
    let mainImgUrl = "";
    let refImg1Url = "";
    let refImg2Url = "";

    try {
      if (img) {
        alert("Uploading main image");
        mainImgUrl = await uploadimg(img, "main");
      }
      if (img1) {
        alert("Uploading image reference 1");
        refImg1Url = await uploadimg(img1, "referimg1");
      }
      if (img2) {
        alert("Uploading image reference 2");
        refImg2Url = await uploadimg(img2, "referimg2");
      }

      alert("Images uploaded successfully");

      const newBlog = {
        ...blogdata,
        mainimage: mainImgUrl,
        referimg1: refImg1Url,
        referimg2: refImg2Url,
      };

      const { error } = await supabase.from("blogs").insert(newBlog);
      if (error) {
        alert(error.message);
        return;
      } else {
        alert("Blog added successfully");
      }

      setblogdata({
        title: "",
        content: "",
        para1: "",
        para2: "",
        mainimage: "",
        referimg1: "",
        referimg2: "",
        destination: "",
      });
      setimg(null);
      setimg1(null);
      setimg2(null);
    } catch (error) {
      alert(error.message);
    }

    setloading(false);
  }
  // async function handlesubmit(e) {
  //   e.preventDefault();
  //   if (!currentuser) {
  //     alert("kindly login");
  //     return;
  //   }
  //   setloading(!loading);
  //   try {
  //     if (img) {
  //       alert("uploading main image");
  //       const url = await uploadimg(img, "main");
  //       setblogdata((prev) => ({ ...prev, mainimage: url }));
  //     }
  //     if (img1) {
  //       alert("uploading img reference1");

  //       const url1 = await uploadimg(img1, "referimg1");
  //       setblogdata((prev) => ({ ...prev, mainimage: url1 }));
  //     }
  //     if (img2) {
  //       alert("uploading img refernce2");
  //       const url2 = await uploadimg(img2, "referimg2");
  //       setblogdata((prev) => ({ ...prev, mainimage: url2 }));
  //     }
  //     alert("images uplaoded successfully");
  //   } catch (error) {
  //     alert(error.message);
  //   }
  //   const { error } = await supabase.from("blogs").insert(blogdata);
  //   if (error) {
  //     alert(error.message);
  //     return;
  //   } else {
  //     alert("blogg added successfuly");
  //   }
  //   setblogdata({
  //     title: "",
  //     content: "",
  //     para1: "",
  //     para2: "",
  //     mainimage: "",
  //     referimg1: "",
  //     referimg2: "",
  //     destination: "",
  //   });
  //   setloading(false);
  // }
  ///img
  async function uploadimg(file, imgname) {
    // const fileext = file.name.split(".").pop();
    const filename = `${Date.now()}_${imgname}`;
    const path = `blogbucket/${filename}`;

    const { error } = await supabase.storage
      .from("blogbucket")
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });
    if (error) {
      alert(error.message);
      return;
    }
    const { data } = supabase.storage.from("blogbucket").getPublicUrl(path);
    return data?.publicUrl || "";
  }

  function handlemainimg(_, file) {
    setimg(file);
  }
  function handleimg1(_, file) {
    setimg1(file);
  }
  function handleimg2(_, file) {
    setimg2(file);
  }

  return (
    <div className="mt-20 flex items-center justify-center gap-4">
      {!loggedin ? (
        <div className="text-center ">
          {" "}
          <h1 className="mb-6 font-semibold text-lg"> Login </h1>{" "}
          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              id="email"
              required
              onChange={emailhandle}
            />
            <input
              type="password"
              placeholder="password"
              value={password}
              id="password"
              required
              onChange={passwordhandle}
              className="w-sm"
            />
            <button
              onClick={handlelogin}
              className=" font-semibold text-lg px-4 py-2 bg-pink-400 rounded hover:bg-pink-800 cursor-pointer"
            >
              Login
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col justify-center">
          <p className="text-center "> ADD BLOG! </p>
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="title"
              value={blogdata.title}
              id="title"
              required
              onChange={(e) =>
                setblogdata({ ...blogdata, title: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="content"
              value={blogdata.content}
              id="content"
              required
              onChange={(e) =>
                setblogdata({ ...blogdata, content: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="para1"
              value={blogdata.para1}
              id="para1"
              required
              onChange={(e) =>
                setblogdata({ ...blogdata, para1: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="para2"
              value={blogdata.para2}
              id="para2"
              required
              onChange={(e) =>
                setblogdata({ ...blogdata, para2: e.target.value })
              }
            />
            <input
              type="file"
              accept="image/*"
              placeholder="mainimage"
              id="mainimage"
              required
              onChange={(e) => handlemainimg("mainimage", e.target.files[0])}
            />
            <input
              type="file"
              accept="image/*"
              placeholder="referimg1"
              id="referimg1s"
              required
              onChange={(e) => handleimg1("referimg1", e.target.files[0])}
            />
            <input
              type="file"
              accept="image/*"
              placeholder="referimg2"
              id="referimg2"
              required
              onChange={(e) => handleimg2("referimg2", e.target.files[0])}
            />
            <input
              type="text"
              placeholder="destination"
              value={blogdata.destination}
              id="destination"
              required
              onChange={(e) =>
                setblogdata({ ...blogdata, destination: e.target.value })
              }
            />
          </div>
          <button
            onClick={handlesubmit}
            className=" mb-8 mt-4 font-semibold text-lg px-4 py-2 bg-pink-400 rounded hover:bg-pink-800 cursor-pointer"
          >
            {" "}
            {!loading ? `add` : `adding`}
          </button>
        </div>
      )}
    </div>
  );
};
// title: "",
// content: "",
// para1: "",
// para2: "",
// mainimage: "",
// referimg1: "",
// referimg2: "",
// destination: "",
export default Admin;
