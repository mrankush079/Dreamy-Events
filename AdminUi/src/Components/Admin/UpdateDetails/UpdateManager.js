import React from 'react'

const UpdateManager = () => {
  return <>
    <div className="login-form-bg m-4" >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-">
                        <div className="form-input-content">
                            <div className="card login-form mb-0" style={{width:"500px"}}>
                                <div className="card-body pt-5"  >
                                        <a className="text-center" href="index.html"> <h4>Update Manager Details</h4></a>
            
                                        <form className="mt-5 mb-5 login-input">
        
                                            <div className="form-group">
                                                <input type="text" className="form-control"  placeholder="Name" required />
                                            </div>
                                            <div className="form-group">
                                                <input type="number" className="form-control"  placeholder="Contact" required />
                                            </div>

                                            <div className="form-group">
                                                <input type="email" className="form-control"  placeholder="Email" required />
                                            </div>
                                                                                         
                                            <button className="btn login-form__btn submit w-100">Update</button>
                                        </form>                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
  </>
}

export default UpdateManager
