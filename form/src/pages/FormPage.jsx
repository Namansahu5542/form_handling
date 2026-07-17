
import React, { useEffect, useRef, useState } from 'react'


const FormPage = () => {
  const [image, setImage] = useState(null);
  const getform = useRef(null);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage((prev) => {
        if (prev) {
          URL.revokeObjectURL(prev);
        }
        return URL.createObjectURL(file);
      });
    }
  };

  useEffect(() => {
    return () => {
      if (image) {
        URL.revokeObjectURL(image);
      }
    };
  }, [image]);

  useEffect(() => {
    const form = getform.current;
    if (!form) return;


     const handleSubmit = async(e) => {
      e.preventDefault();
      const data = new FormData(form);
      const fname = data.get('Name');
      const femail = data.get('mail');
      const img = data.get('image');
      const fme = data.get('fname');
      const mne = data.get('mname');
      const pass = data.get('pass');
      const gender = data.get('gender');
      const complain = data.get('complain')

      // compute individual checks and log for debugging
      const ans1 = correctname(fname);
      const ans2 = isValidEmail(femail);
      const ans3 = correcfname(fme, mne);
      const ans4 = correcMname(mne, fme);
      const ans5 = correctPass(pass);
      const ans6 = gen(gender);

      const formdata = {
        "Name": fname,
        "Father Name": fme,
        "Mother Name": mne,
        "email": femail,
        "Password": pass,
        "Gender": gender
      };

      console.log({ fname, femail, fme, mne, pass, gender });
      console.log({ ans1, ans2, ans3, ans4, ans5, ans6 });

      const failed = [];
      if (!ans1) failed.push('Name too short');
      if (!ans2) failed.push('Email invalid');
      if (!ans3) failed.push("Father's name invalid or matches mother's");
      if (!ans4) failed.push("Mother's name invalid or matches father's");
      if (!ans5) failed.push('Password does not meet complexity');
      if (!ans6) failed.push('Gender not selected');

      if (failed.length === 0) {

        try {
          const response = await fetch('http://localhost:3000/submit', {
            method: 'POST',
            body: data,
          });

          if (response.ok) {
            alert("Data submitted successfully");
          } else {
            alert("Error occured in data submission");
          }


        } catch (err) {
          console.log("ERROR OCCURED :\n" + err);
        }

        console.log('Form submitted successfully');

      } else {
        alert('Validation failed: ' + failed.join('; '));
      }
    };

    form.addEventListener('submit', handleSubmit);
    return () => form.removeEventListener('submit', handleSubmit);
  }, [getform]);

  function correctname(Name) {
    if (!Name) return false;
    return String(Name).trim().length > 2;
  }
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return false;
    return regex.test(String(email).trim());
  }
  function correcfname(Name1, Name2) {
    if (!Name1) return false;
    if (Name1 === Name2) return false;
    return String(Name1).trim().length > 2;
  }
  function correcMname(Name1, Name2) {
    if (!Name2) return false;
    if (Name1 === Name2) return false;
    return String(Name2).trim().length > 2;
  }
  function correctPass(ps) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!ps) return false;
    return regex.test(String(ps));
  }
  function gen(Gender) {
    return !!Gender;
  }



  return (
    <div className='min-h-screen w-full bg-black p-3 sm:p-4'>
      <main className='mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-5xl flex-col overflow-auto rounded-2xl bg-gray-300 p-4 sm:p-6'>
        <div className='flex w-full flex-col gap-4 text-base font-sans text-black sm:text-lg'>
          <form ref={getform} action="/submit" method='post' onSubmit={(e) => e.preventDefault()} className='flex w-full flex-col gap-4'>
            <div className='grid gap-4 lg:grid-cols-[1fr_auto]'>
              <div className='grid gap-3 sm:grid-cols-2'>
                <div className='flex flex-col gap-2'>
                  <label className='rounded-2xl px-2 py-1' htmlFor='forName'>Enter Name :</label>
                  <input className='w-full min-w-0 rounded-2xl border-2 border-black bg-white px-3 py-2 text-sm sm:text-base' type='text' name='Name' placeholder='ex-Naman Sahu' id='forName' />
                </div>



                <div className='flex flex-col gap-2'>
                  <label className='rounded-2xl px-2 py-1' htmlFor='formail'>Enter Email :</label>
                  <input className='w-full min-w-0 rounded-2xl border-2 border-black bg-white px-3 py-2 text-sm sm:text-base' type='email' name='mail' placeholder='ex-namansahu5542@gmail.com' id='formail' />
                </div>
              </div>

              <div className='flex flex-col items-start gap-2 rounded-2xl border border-black/30 bg-white/70 p-3 shadow-sm sm:min-w-55'>
                <label htmlFor='ffile' className='cursor-pointer rounded-xl border border-black bg-black px-3 py-2 text-sm font-medium text-white transition duration-200 hover:bg-gray-800'>Choose Image</label>
                <input className='hidden' type='file' accept='image/*' name='image' id='ffile' onChange={handleChange} />
                <div className='flex h-32 w-24 items-center justify-center overflow-hidden rounded-xl border border-black bg-gray-100'>
                  {image ? (
                    <img src={image} alt='Uploaded preview' className='h-full w-full object-contain' />
                  ) : (
                    <span className='px-2 text-center text-xs text-gray-600'>No image selected</span>
                  )}
                </div>
              </div>
            </div>

            <div className='grid gap-3 md:grid-cols-[180px_minmax(0,1fr)]'>
              <label className='rounded-2xl px-2 py-1' htmlFor='forfname'>Enter Father\'s Name :</label>
              <input className='w-full min-w-0 rounded-2xl border-2 border-black bg-white px-3 py-2 text-sm sm:text-base' type='text' name='fname' id='forfname' />
            </div>

            <div className='grid gap-3 md:grid-cols-[180px_minmax(0,1fr)]'>
              <label className='rounded-2xl px-2 py-1' htmlFor='forMname'>Enter Mother\'s Name :</label>
              <input className='w-full min-w-0 rounded-2xl border-2 border-black bg-white px-3 py-2 text-sm sm:text-base' type='text' name='mname' id='forMname' />
            </div>

            <div className='grid gap-3 md:grid-cols-[180px_minmax(0,1fr)]'>
              <label className='rounded-2xl px-2 py-1' htmlFor='forpass'>Enter Password :</label>
              <input className='w-full min-w-0 rounded-2xl border-2 border-black bg-white px-3 py-2 text-sm sm:text-base' type='password' name='pass' id='forpass' />
            </div>

            <div className='w-full max-w-70 rounded-2xl border border-black/20 bg-white/70 p-3'>
              <p className='mb-2 font-medium'>Choose your Gender</p>
              <div className='flex flex-wrap gap-4'>
                <label className='flex items-center gap-2'>
                  <input type='radio' name='gender' value='male' />
                  <span>Male</span>
                </label>
                <label className='flex items-center gap-2'>
                  <input type='radio' name='gender' value='female' />
                  <span>Female</span>
                </label>
                <label className='flex items-center gap-2'>
                  <input type='radio' name='gender' value='bisexual' />
                  <span>Bisexual</span>
                </label>
                <label className='flex items-center gap-2'>
                  <input type='radio' name='gender' value='others' />
                  <span>Others</span>
                </label>
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='concern'>Write your concern</label>
              <textarea name='complain' id='concern' rows='4' className='min-h-25 w-full rounded-2xl border-2 border-black bg-white px-3 py-2 text-sm sm:text-base' />
            </div>
            <div className='w-full flex justify-center items-center'>
              <button className='bg-black rounded-2xl p-2 font-sans text-white text-2xl' type="submit">Submit</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )

}
export default FormPage;
