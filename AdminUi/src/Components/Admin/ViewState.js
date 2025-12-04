import React from 'react'
import { Link } from 'react-router-dom'

const ViewState = () => {
    return <>
        <div className="content-body">

            <div className="container-fluid mt-3">

                <div className="row d-flex justify-content-center">
                    <div className="col-lg-4">
                        <div className="card">
                            <div className="card-body" style={{ padding: "0.88rem 0.81rem" }}>
                                <div className="active-member">
                                    <div className="table-responsive">
                                        <div className="d-flex justify-content-between">
                                            <h4>View States</h4>
                                            <Link to="/admin/addState"><button className="btn btn-primary">Add state</button></Link>
                                        </div>
                                        <table className="table table-xs mb-0">
                                            <thead className=" d-flex justify-content-center">
                                                <tr>
                                                    <th>State Name</th>

                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr >
                                                    <td >
                                                        <span className='float-left'>Madhya Pradesh </span>
                                                        <Link to="/mp"><button className="btn btn-primary float-right">City</button></Link>
                                                    </td>
                                                </tr>
                                                <tr >
                                                    <td>
                                                        <span className='float-left'>Uttar Pradesh</span>
                                                        <Link to="/up"><button className="btn btn-primary float-right">City</button></Link>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <span className='float-left'>Panjab</span>
                                                        <Link to="/punjab"><button className="btn btn-primary float-right">City</button></Link>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <span className='float-left'>Chhattisgarh</span>
                                                        <Link to="/cg"><button className="btn btn-primary float-right">City</button></Link>
                                                    </td>
                                                </tr>

                                            </tbody>
                                        </table>
                                        <br />



                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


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

export default ViewState
