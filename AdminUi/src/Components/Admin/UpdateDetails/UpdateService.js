import React from 'react'
import { Link } from 'react-router-dom'

const UpdateService = () => {
    return <>
        <div class="login-form-bg m-4" >
            <div class="container">
                <div class="row justify-content-center" style={{ height: "550px;" }}>
                    <div class="col-xl-">
                        <div class="form-input-content">
                            <div class="card login-form mb-0 ml-5" style={{ width: "450px" }} >
                                <div class="card-body pt-5"  >
                                    <Link to="/admin/viewService"><button class="btn btn-primary d-flex justify-content-center" style={{ marginTop: "-40px", marginRight: "-20px", float: "right" }}>View</button></Link>

                                    <h4 class="d-flex justify-content-center">Update Service Details</h4>


                                    <form class="mt-5 mb-5 login-input">

                                        <div class="form-group">
                                            <input type="text" class="form-control" placeholder="Service Name" required />
                                        </div>


                                        <div class="form-group">
                                            <input type="text" class="form-control" placeholder="Service Description" required />
                                        </div>


                                        <button class="btn login-form__btn submit w-100">Update</button>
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

export default UpdateService
