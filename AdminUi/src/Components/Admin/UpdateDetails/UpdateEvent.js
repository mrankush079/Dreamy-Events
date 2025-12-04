import React from 'react'

const UpdateEvent = () => {
  return<>
          <div className="login-form-bg m-4" >
            <div className="container">
                <div className="row justify-content-center" style={{height:"550px;"}}>
                    <div className="col-xl-">
                        <div className="form-input-content">
                            <div className="card login-form mb-0 ml-5" style={{width:"450px"}} >
                                <div className="card-body pt-5"  >
                                    
                                        <a className="text-center" href="index.html"> <h4>Update Events Details</h4></a>
                                   
            
                                        <form className="mt-5 mb-5 login-input">
                                            
                                            <div className="form-group">
                                                <input type="text" className="form-control"  placeholder="Event Name" required />
                                            </div>

                                            <div className="form-group">
                                                <input type="number" className="form-control"  placeholder="Event Budget" required />
                                            </div>

                                            <div className="form-group">
                                                <input type="text" className="form-control"  placeholder="Event Description" required />
                                            </div>

                                            
                                            <button className="btn login-form__btn submit w-100">Update Event</button>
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

export default UpdateEvent
