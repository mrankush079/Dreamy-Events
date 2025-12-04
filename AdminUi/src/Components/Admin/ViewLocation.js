import React from 'react'
import { Link } from 'react-router-dom'

const ViewLocation = () => {
    return <>
        <div className="content-body">

            <div className="container-fluid mt-3">

                <div className="row">
                    <div className="col-lg-12">
                        <div className="card">
                            <div className="card-body" style={{ padding: "0.88rem 0.81rem" }}>
                                <div className="active-member">
                                    <div className="table-responsive">
                                        <div className='d-flex justify-content-between'>
                                            <h4 className=""> Location Detalis</h4>
                                            <Link to="/admin/addLocation"><button className="btn btn-primary d-flex justify-content-center" style={{ float: "right" }}>Add Location</button></Link>

                                        </div>
                                        <table className="table table-xs mb-0">


                                            <thead>
                                                <tr>

                                                    <th>Event_name</th>
                                                    <th>State</th>
                                                    <th>City</th>
                                                    <th>Address</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span></td>

                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                                <tr>

                                                    <td>
                                                        <span>Haldi</span>
                                                    </td>

                                                    <td>
                                                        <span>Madhya Pradesh</span>
                                                    </td>
                                                    <td>
                                                        <span>Indore</span>
                                                    </td>
                                                    <td>
                                                        <span>Rajwada chowk Indore opp. SBI bank</span>
                                                    </td>
                                                    <td><span><Link to="/updateLocation" data-toggle="tooltip" data-placement="top" title="Edit" className="mr-2"><i className="fa fa-pencil color-muted m-r-5"></i> </Link><a href="#" data-toggle="tooltip" data-placement="top" title="Delete" onclick="alert('Delete Event Details...')"><i className="fa fa-close color-danger"></i></a></span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className="row">
        
        
        <div className="col-xl-6 col-lg-12 col-sm-12 col-xxl-12">
            <div className="card">
                <div className="card-body">
                        <h4 className="card-title mb-0">Store Location</h4>
                    <div id="world-map" style={{height: "470px;"}}></div>
                </div>        
            </div>
        </div>
    </div> */}



                <div className="row">
                    <div className="col-lg-3 col-sm-6">
                        <div className="card">
                            <div className="social-graph-wrapper widget-facebook">
                                <span className="s-icon"><i className="fa fa-facebook"></i></span>
                            </div>
                            <div className="row">
                                <div className="col-6 border-right">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">89k</h4>
                                        <p className="m-0">Friends</p>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">119k</h4>
                                        <p className="m-0">Followers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                        <div className="card">
                            <div className="social-graph-wrapper widget-linkedin">
                                <span className="s-icon"><i className="fa fa-linkedin"></i></span>
                            </div>
                            <div className="row">
                                <div className="col-6 border-right">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">89k</h4>
                                        <p className="m-0">Friends</p>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">119k</h4>
                                        <p className="m-0">Followers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                        <div className="card">
                            <div className="social-graph-wrapper widget-googleplus">
                                <span className="s-icon"><i className="fa fa-google-plus"></i></span>
                            </div>
                            <div className="row">
                                <div className="col-6 border-right">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">89k</h4>
                                        <p className="m-0">Friends</p>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">119k</h4>
                                        <p className="m-0">Followers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                        <div className="card">
                            <div className="social-graph-wrapper widget-twitter">
                                <span className="s-icon"><i className="fa fa-twitter"></i></span>
                            </div>
                            <div className="row">
                                <div className="col-6 border-right">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">89k</h4>
                                        <p className="m-0">Friends</p>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="pt-3 pb-3 pl-0 pr-0 text-center">
                                        <h4 className="m-1">119k</h4>
                                        <p className="m-0">Followers</p>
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

export default ViewLocation
