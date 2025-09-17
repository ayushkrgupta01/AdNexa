import React from 'react'

const TransferEpinForm = () => {
  return (
    <div>TransferEpinForm</div>
  )
}

export default TransferEpinForm;




// import React, { useState } from "react";
// import {
//   Card,
//   CardBody,
//   Col,
//   Container,
//   Row,
//   FormGroup,
//   Label,
// } from "reactstrap";
// import { Btn, H6, P } from "../../AbstractElements";
// import Breadcrumbs from "../../CommonElements/Breadcrumbs/Breadcrumbs";
// import { useSweetAlert } from "../../Context/SweetAlertContext";
// import Loader from "../../CommonElements/Loader/Loader";
// import { decryptData } from "../../utils/helper/Crypto";
// import { Formik, Field, Form, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { useTransferEpin } from "../../Service/TransferEpin/TransferEpin";

// const PinTransferPage = () => {
//   const { getPinDetails, transferPin, loading } = useTransferEpin();
//   const { showAlert, ShowSuccessAlert, ShowConfirmAlert } = useSweetAlert();

//   const [pinDetails, setPinDetails] = useState<any>(null);
//   const [pinList, setPinList] = useState<any[]>([]);
//   const [userSuggestions, setUserSuggestions] = useState<any[]>([]);

//   const ClientID = decryptData(localStorage.getItem("clientId") || "");

//   // ✅ Validation Schema
//   const TransferSchema = Yup.object().shape({
//     ToClientId: Yup.string().required("Select recipient user"),
//     PinId: Yup.string().required("Select a Pin"),
//   });

//   // ✅ Autocomplete search API
//   const handleUserSearch = async (query: string) => {
//     if (!query) {
//       setUserSuggestions([]);
//       return;
//     }
//     try {
//       const res = await axios.post(
//         "http://122.160.25.202/sukanya/APP/API/API/Order/AutoCompleteCustomerData",
//         { prefix: query } // check API docs if param name differs
//       );
//       if (res.data && Array.isArray(res.data)) {
//         setUserSuggestions(res.data);
//       } else {
//         setUserSuggestions([]);
//       }
//     } catch (err) {
//       console.error("Autocomplete error", err);
//       setUserSuggestions([]);
//     }
//   };

//   // ✅ When user is selected → load their available pins
//   const handleSelectUser = async (
//     clientId: string,
//     setFieldValue: (field: string, value: any) => void
//   ) => {
//     setFieldValue("ToClientId", clientId);
//     setUserSuggestions([]);

//     // Fetch pins of this user
//     const payload = {
//       procName: "MemberPin",
//       Para: JSON.stringify({
//         ClientId: clientId,
//         ActionMode: "List", // 🔑 backend must support this
//       }),
//     };

//     const res = await getPinDetails(payload);
//     if (res && Array.isArray(res) && res.length > 0) {
//       setPinList(res);
//     } else {
//       setPinList([]);
//       showAlert("No pins available for this user");
//     }
//   };

//   // ✅ Handle Transfer
//   const handleTransfer = async (values: any) => {
//     const confirmed = await ShowConfirmAlert(
//       "Transfer Pin",
//       "Are you sure you want to transfer this Pin?"
//     );
//     if (!confirmed) return;

//     const payload = {
//       procName: "MemberPin",
//       Para: JSON.stringify({
//         PinId: values.PinId,
//         ClientId: values.ToClientId,
//         MemberId: ClientID,
//         ActionMode: "Transfer",
//       }),
//     };

//     const res = await transferPin(payload);

//     if (res[0]?.statuscode === 1) {
//       ShowSuccessAlert(res[0].msg);
//       setPinDetails(null);
//       setPinList([]);
//     } else {
//       showAlert(res[0]?.msg || "Transfer failed");
//     }
//   };

//   return (
//     <>
//       <Breadcrumbs
//         mainTitle="E-Pin Transfer"
//         parent="Pins"
//         ChildName="Transfer"
//       />
//       <Container fluid>
//         {loading && <Loader />}
//         <Row>
//           <Col xl="12">
//             <Card>
//               <CardBody>
//                 <Formik
//                   initialValues={{ ToClientId: "", PinId: "" }}
//                   validationSchema={TransferSchema}
//                   onSubmit={(values, { setSubmitting }) => {
//                     handleTransfer(values);
//                     setSubmitting(false);
//                   }}
//                 >
//                   {({ setFieldValue, values }) => (
//                     <Form>
//                       <Row>
//                         {/* ✅ Recipient Autocomplete */}
//                         <Col md="6">
//                           <FormGroup style={{ position: "relative" }}>
//                             <Label>Recipient User</Label>
//                             <Field
//                               type="text"
//                               name="ToClientId"
//                               placeholder="Search user..."
//                               className="form-control"
//                               onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
//                                 const val = e.target.value;
//                                 setFieldValue("ToClientId", val);
//                                 handleUserSearch(val);
//                               }}
//                               autoComplete="off"
//                             />
//                             <ErrorMessage
//                               name="ToClientId"
//                               component="div"
//                               className="text-danger"
//                             />

//                             {/* Suggestions dropdown */}
//                             {userSuggestions.length > 0 && (
//                               <ul
//                                 className="list-group"
//                                 style={{
//                                   position: "absolute",
//                                   top: "100%",
//                                   left: 0,
//                                   right: 0,
//                                   zIndex: 1000,
//                                   maxHeight: "200px",
//                                   overflowY: "auto",
//                                 }}
//                               >
//                                 {userSuggestions.map((u, idx) => (
//                                   <li
//                                     key={idx}
//                                     className="list-group-item list-group-item-action"
//                                     onClick={() =>
//                                       handleSelectUser(u.ClientId, setFieldValue)
//                                     }
//                                     style={{ cursor: "pointer" }}
//                                   >
//                                     {u.UserName} ({u.ClientId})
//                                   </li>
//                                 ))}
//                               </ul>
//                             )}
//                           </FormGroup>
//                         </Col>

//                         {/* ✅ Pin List */}
//                         <Col md="6">
//                           <FormGroup>
//                             <Label>Select Pin</Label>
//                             <Field as="select" name="PinId" className="form-select">
//                               <option value="">-- Select Pin --</option>
//                               {pinList.map((pin, idx) => (
//                                 <option key={idx} value={pin.PinId}>
//                                   {pin.Detail || `Pin ${pin.PinId}`}
//                                 </option>
//                               ))}
//                             </Field>
//                             <ErrorMessage
//                               name="PinId"
//                               component="div"
//                               className="text-danger"
//                             />
//                           </FormGroup>
//                         </Col>
//                       </Row>

//                       <Row>
//                         <Col md="12" className="d-flex justify-content-end">
//                           <Btn color="primary" type="submit">
//                             Transfer
//                           </Btn>
//                         </Col>
//                       </Row>
//                     </Form>
//                   )}
//                 </Formik>
//               </CardBody>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </>
//   );
// };

// export default PinTransferPage;
