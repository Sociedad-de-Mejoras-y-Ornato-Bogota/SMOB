import Page_tipe_full from '../../../../components/page-tipe-full/page-tipe-full';
import '../../../Comp-Territorial/EstructuraEP.css';
function Colegios() {
  return (
    <>
    <Page_tipe_full title="Colegios de Bogotá" content_url ="https://sosmejorasbogota.maps.arcgis.com/apps/dashboards/6a981ad74fca4edaba70c51bc6796716#"/>
   <center style={{ color: "#762f0b" }}>Fuente: Secretaría de Educación Distrital.</center>
    </>
  );
}

export default Colegios;