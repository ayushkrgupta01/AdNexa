
import React, { useEffect, useState } from 'react';
import {Btn, P} from '../../AbstractElements'
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup, Row, Col, Label } from 'reactstrap';
import { Formik, Field, Form, ErrorMessage } from "formik";
import {Ticket_PropsType, TicketData, ChatForm_PropsType, ChatForm_Data } from './DataType/ModalType'
import {ModalForm_validSchema, ChatModal_FormSchema} from './FormSchema/FormSchema'
import { decryptData} from "../../utils/helper/Crypto";
import {SupportTicketService} from '../../Service/SupportTickets/STicketsService'
import {useSweetAlert} from '../../Context/SweetAlertContext'
import PropTypes from 'prop-types';
import { useCommonService } from '../../Service/CommonService/Commonservice';

function NewsModal(props:any) {
  const { btnName, className, NewsID, openModal} = props;
  const [modal, setModal] = useState(false);
  const {loading, ApiCalling} = useCommonService();
  const [Data, setData] = useState<any>([])
  const {ShowSuccessAlert} = useSweetAlert()

  useEffect(()=>{
    if(openModal){
      toggle()
    }
  }, [openModal])


  const toggle = async() => {
    const OBJ ={
        procName:"News",
        Para:JSON.stringify({ActionMode:'Select', NewsId:NewsID})
    }
    if(NewsID){
           const res  = await ApiCalling(OBJ);
    setData(res)
     setModal(!modal);
    }
 
  }


  const closeBtn = (
    <Btn className="close primary" style={{color:'#fff', fontSize:'20px'}} onClick={toggle} type="button">
      &times;
    </Btn>
  );

  return (
    <div>
      <Btn className="emailbox btn btn-primary" style={{width:'100px'}} onClick={toggle}>
        {btnName}
      </Btn>
      <Modal isOpen={modal} toggle={toggle} className={className}>
        <ModalHeader toggle={toggle} close={closeBtn} className='justify-content-between'>
          <P>{Data[0]?.NewsHeading}</P>
        </ModalHeader>
        <ModalBody>
             <Col>
                <img className='w-100' style={{height:'60vh'}} src={`${import.meta.env.VITE_APP_NEWS_IMAGE}/${Data[0]?.NewsIconImage}`}/>
             </Col>
             <Col className='py-2'>
                <p dangerouslySetInnerHTML={{ __html: Data[0]?.NewsDescription }}/>
             </Col>
        </ModalBody>
      </Modal>
    </div>
  );
}


export default NewsModal;