import React from 'react'
import { Link } from 'react-router-dom'

const AddLocation = () => {
  return <>
    <div className="content-body">

        <div className="container-fluid mt-3">


        <div className="login-form-bg h-100">
            <div className="container h-100">
                <div className="row justify-content-center h-100">
                    <div className="col-xl-6">
                        <div className="form-input-content">
                            <div className="card login-form mb-0">
                                <div className="card-body pt-5">
                                    <Link to="/admin/viewLocation"><button className="btn btn-primary d-flex justify-content-center" style={{marginTop:"-40px", marginRight:"-20px", float: "right"}}>View</button></Link>
                            
                                    <h4>Add Location Details</h4>
                            
                                    

                                    <form className="mt-5 mb-5 login-input">
                                        
                                        <div className="form-group">
                                            <input type="text" className="form-control" placeholder="Enter event name" required />
                                        </div>
                                        
                                        <div className="form-group">
                                            <input type="text" className="form-control" placeholder="Enter event state" 
                                                required />
                                        </div>
                                        <div className="form-group">
                                            <input type="text" className="form-control" placeholder="Enter event city"
                                                required />
                                        </div>
                                        <div className="form-group">
                                            <input type="text" className="form-control" placeholder="Enter event address"
                                                required />
                                        </div>
                                        
                                        <button className="btn login-form__btn submit w-100">submit</button>
                                    </form>
                                
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


</div>
  </>
}

export default AddLocation
