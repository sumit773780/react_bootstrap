import { CartFill, ChevronRight } from "react-bootstrap-icons";
import Breadcrumb from "react-bootstrap/Breadcrumb";

function RBBreadcrumbs() {

  const Customlink = (props) => {
    const {href,children} =props 
    return <li>{children} <ChevronRight/></li>
  }
  return (
    <>
      <Breadcrumb >
        <Breadcrumb.Item as={Customlink} bsPrefix=" " href="#cloud" >Cloud</Breadcrumb.Item>
        <Breadcrumb.Item as={Customlink} bsPrefix=" " href="#files">Files</Breadcrumb.Item>
        <Breadcrumb.Item as={Customlink} bsPrefix=" " href="#project">Project</Breadcrumb.Item>
        <Breadcrumb.Item  bsPrefix=" " active>ProjectName</Breadcrumb.Item>
      </Breadcrumb>
    </>
  );
}

export default RBBreadcrumbs;