import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Layout from './layout/layout';
import Home from './pages/home/home';

import ConstruyendoCivilidad from './pages/Civilidad/ConstruyendoCivilidad';
import ResponsabilidadSocial from './pages/Civilidad/SMOB';
import CiudadYCiudadania from './pages/Civilidad/Ciudadyciudadania/CiudadyCiudadania';
import CiudaniaYCivildiad from './pages/Civilidad/Ciudadyciudadania/CiudadaniaYcivilidad';
import OrigenesCivilidad from './pages/Civilidad/Ciudadyciudadania/Origenesdelacivilidad';
import CivilidadyComplejidad from './pages/Civilidad/Ciudadyciudadania/CivilidadYcomplejidad';
import Responsabilidad from './pages/Civilidad/Ciudadyciudadania/Responsabilidad';
import BogotaCiudadCompleja from './pages/Civilidad/Ciudadyciudadania/BogotaCiudadCompleja';

import Marco from './pages/Marco-Institucional/Marco';
import AgendaYods from './pages/Marco-Institucional/AgendaYods';
import LeyesOrdenamiento from './pages/Marco-Institucional/LeyesOrdenamiento/LeyesOrdenamiento';
import AntecentesLey from './pages/Marco-Institucional/LeyesOrdenamiento/AntecedentesLey';
import EsquemaLey from './pages/Marco-Institucional/LeyesOrdenamiento/EsquemaLey';
import EstruturaAdmin from './pages/Marco-Institucional/EstructuraAdmin/EstructuraAdmin';
import LineaTiempoiEA from './pages/Marco-Institucional/EstructuraAdmin/LineaTiempoEA';
import Evolucion from './pages/Marco-Institucional/EstructuraAdmin/Evolucion';
import HistoricoBogota from './pages/Marco-Institucional/ParticipacionCiudadana/Comportamiento electoral/HistoricoBogota';
import OrganizacionesSociales from './pages/Marco-Institucional/ParticipacionCiudadana/organizaciones';
import Eleccionesregionales from './pages/Marco-Institucional/ParticipacionCiudadana/Comportamiento electoral/Eleccionesregionales';

import Poblacional from './pages/Comp-Poblacional/Poblacional';
import Conflicto from './pages/Comp-Poblacional/Conflicto-Civilidad/Conflicto';
import BogotaAscediada from './pages/Comp-Poblacional/Conflicto-Civilidad/bogota_asediada';
import Discordia from './pages/Comp-Poblacional/Conflicto-Civilidad/Discordia';
import CaminoIndependencia from './pages/Comp-Poblacional/Conflicto-Civilidad/CaminoIndependencia';
import Demografiavu from './pages/Comp-Poblacional/Conflicto-Civilidad/Demografia';
import Demografia from './pages/Comp-Poblacional/Demografia/Demografia';
import EvolucionDemografica from './pages/Comp-Poblacional/Demografia/Evolucion/EvolucionDemografica';
import Crecimiento from './pages/Comp-Poblacional/Demografia/Crecimiento/Crecimiento';
import Ecuacion from './pages/Comp-Poblacional/Demografia/Ecuacion/Ecuacion';
import Series from './pages/Comp-Poblacional/Demografia/Series/Series';
import Piramides from './pages/Comp-Poblacional/Demografia/Piramides/Piramides';
import PiramidesDistribucion from './pages/Comp-Poblacional/Demografia/Piramides/DistribucionSexo';
import PiramidesComparacion from './pages/Comp-Poblacional/Demografia/Piramides/ComparacionCenso';
import Indices from './pages/Comp-Poblacional/Demografia/indices/Indices';
import Proyecciones from './pages/Comp-Poblacional/Demografia/Proyecciones_Poblacion/Proyecciones_Poblacion';
import SocioEspacial from './pages/Comp-Poblacional/EstructuraSocioEspacial/SocioEspacial';
import Espacial from './pages/Comp-Poblacional/EstructuraSocioEspacial/SegregacionEspacial';
import SocioEconomica from './pages/Comp-Poblacional/EstructuraSocioEconomica/SocioEconomica';
import AnalisisPob from './pages/Comp-Poblacional/EstructuraSocioEconomica/AnalisisdePobrezaenColombia';
import Pobrezasabana from './pages/Comp-Poblacional/EstructuraSocioEconomica/Pobrezasabana';
import Fragmentacionpredial from './pages/Comp-Poblacional/EstructuraSocioEconomica/Fragmentacionpredial';
import PIB from './pages/Comp-Poblacional/EstructuraSocioEconomica/PIB';
import Situacionfiscal from './pages/Comp-Poblacional/EstructuraSocioEconomica/Situacionfiscal';
import Territorial from './pages/Comp-Territorial/Territorial';
import EvolucionHuella from './pages/Comp-Territorial/EvolucionHuella';
import IndicadoresUrban from './pages/Comp-Territorial/IndicadoresUrban';
import EstructuraEP from './pages/Comp-Territorial/EstructuraEP';
import Sistemahidrico from './pages/Comp-Territorial/Sistemahidrico';
import Mineria from './pages/Comp-Territorial/Estructura-rural/Mineria';
import Floricultura from './pages/Comp-Territorial/Estructura-rural/Floricultura';
import Agricultura from './pages/Comp-Territorial/Estructura-rural/Agricultura';
import Potencialagricola from './pages/Comp-Territorial/Sistema-ambiental/Potencialagricola';
import PotencialhidricoCCAM from './pages/Comp-Territorial/Sistema-ambiental/PotencialhidricoCCAM';
import Potencialecosistemico from './pages/Comp-Territorial/Sistema-ambiental/Potencialecosistemico';

import Bienestar from './pages/Comp-Bienestar/Ordenamiento';
import Infraestructura from './pages/Comp-Bienestar/Infraestructura/infraestructura';
import SistemaV from './pages/Comp-Bienestar/Infraestructura/SistemaVial';
import SistemaEP from './pages/Comp-Bienestar/Infraestructura/SistemaEspacioPublico/SistemaEspacioPublico';
import Pppym from './pages/Comp-Bienestar/Infraestructura/SistemaEspacioPublico/PPPYM';
import Equipamientos from './pages/Comp-Bienestar/Infraestructura/SistemaEspacioPublico/Equipamientos';
import SistemaS from './pages/Comp-Bienestar/Infraestructura/SistemaServiciosPublicos';
import Iglesias from './pages/Comp-Bienestar/Infraestructura/SistemaEspacioPublico/Iglesias';
import Colegios from './pages/Comp-Bienestar/Infraestructura/SistemaEspacioPublico/Colegios';
import AguaYAcueducto from './pages/Comp-Bienestar/Infraestructura/Acueducto';
import Acueductoclase from './pages/Comp-Bienestar/Infraestructura/Acueductoclase';
import SGas from './pages/Comp-Bienestar/Infraestructura/Gas';
import Energia from './pages/Comp-Bienestar/Infraestructura/Energia';
import Telecomunicaciones from './pages/Comp-Bienestar/Infraestructura/Telecomunicaciones';
import Basuras from './pages/Comp-Bienestar/Infraestructura/Basuras';
import EstructuraUrb from './pages/Comp-Bienestar/Estructura/Estructura';
import TipologiaUrban from './pages/Comp-Bienestar/Estructura/TipologiaUrban/TipologiaUrban';
import Vivienda from './pages/Comp-Bienestar/Infraestructura/Vivienda';
import Estudiodevivienda from './pages/Comp-Bienestar/Estructura/Vivienda/Estudiodevivienda';
import Ejerciciodevivienda from './pages/Comp-Bienestar/Estructura/Vivienda/Ejerciciodevivienda';
import HistoriaBarrios from './pages/Comp-Bienestar/Estructura/TipologiaUrban/HistoriaBarrios';
import CondicionesHab from './pages/Comp-Bienestar/Estructura/TipologiaUrban/CondicionesHab';
// import Usos from './pages/Comp-Bienestar/Estructura/Vivienda/Usos';
import Informal from './pages/Comp-Bienestar/Estructura/Vivienda/informal';
import Estatal from './pages/Comp-Bienestar/Estructura/Vivienda/estatal';
import Privada from './pages/Comp-Bienestar/Estructura/Vivienda/privada';
import Comercio from './pages/Comp-Bienestar/Estructura/Vivienda/Comercio/comercio';
import Industria from './pages/Comp-Bienestar/Estructura/Vivienda/Industria/industria';

import DesarrolloUrb from './pages/Comp-Bienestar/Estructura/Vivienda/DesarrollosUrb';
import ViviendaPP from './pages/Comp-Bienestar/Estructura/Vivienda/Desarrollos/viviendaporperiodos';
import Estudios from './pages/Comp-Bienestar/Estructura/Vivienda/Desarrollos/estudio';
import Barrios from './pages/Comp-Bienestar/Estructura/Vivienda/Desarrollos/barrios';
import LineaTiempo from './pages/Comp-Bienestar/Estructura/Vivienda/LineaTiempo';
import Tratamientos from './pages/Comp-Bienestar/Estructura/Tratamientos/Tratamientos';
import TraConservacion from './pages/Comp-Bienestar/Estructura/Tratamientos/Conservacion';
import TraRenovacion from './pages/Comp-Bienestar/Estructura/Tratamientos/Renovacion';
import TraDesarrollo from './pages/Comp-Bienestar/Estructura/Tratamientos/Desarrollo';
import Instrumentos from './pages/Comp-Bienestar/Instrumentos/Instrumentos';
import Planificacion from './pages/Comp-Bienestar/Instrumentos/Planificacion';
import Gestion from './pages/Comp-Bienestar/Instrumentos/Gestion';
import Financiacion from './pages/Comp-Bienestar/Instrumentos/Financiacion';
import cercade from './pages/Comp-Bienestar/cercade';




import Modelos from './pages/ModelosUrbanos/Modelos';
import BogotaColonial from './pages/ModelosUrbanos/BogotaColonial';
import BogotaRepublicana from './pages/ModelosUrbanos/BogotaRepublicana';
import Visionsabana from './pages/ModelosUrbanos/Visionsabana';

import Noticias from './pages/Noticias/Noticias';
import Libros from './pages/Repositorio/Libros';
import SistemaEquipamientos from './pages/Comp-Bienestar/Estructura/SistemaEquipamientos';
import SaludBogota from './pages/Comp-Bienestar/Estructura/SaludBogota';
import BogotaFutura from './pages/ModelosUrbanos/BogotaFutura';
import Municipio from './pages/Comp-Territorial/Municipio';







const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route exact path="/" Component={Home} />
          {/* Rutas contruyendo civilidad */}
          <Route path="construyendo civilidad" Component={ConstruyendoCivilidad} />
          <Route path="construyendo civilidad/ La responsabilidad social de la Sociedad de Mejoras y Ornato de Bogotá" Component={ResponsabilidadSocial} />
          <Route path='construyendo civilidad/Cuidad y cuidadanía' Component={CiudadYCiudadania} />
          <Route path='construyendo civilidad/Cuidad y cuidadanía/Cuidadanía y civilidad' Component={CiudaniaYCivildiad} />
          <Route path='construyendo civilidad/Cuidad y cuidadanía/Orígenes de la civilidad en Colombia' Component={OrigenesCivilidad} />
          <Route path='construyendo civilidad/Cuidad y cuidadanía/Bogotá: una ciudad compleja' Component={BogotaCiudadCompleja} />
          <Route path='construyendo civilidad/Cuidad y cuidadanía/Civilidad y complejidad' Component={CivilidadyComplejidad} />
          <Route path='construyendo civilidad/Cuidad y cuidadanía/La responsabilidad social de la Sociedad de Mejoras y Ornato de Bogotá' Component={Responsabilidad} />

          {/* Rutas marco institucional  */}
          <Route path="sistemas regulatorios" Component={Marco} />
          <Route path="sistemas regulatorios/Nueva agenda urbana y los ODS" Component={AgendaYods} />
          <Route path="sistemas regulatorios/Leyes de ordenamiento territorial" Component={LeyesOrdenamiento} />
          <Route path="sistemas regulatorios/Leyes de ordenamiento territorial/Antecedentes de la Ley 388 de 1997" Component={AntecentesLey} />
          <Route path="sistemas regulatorios/Leyes de ordenamiento territorial/Esquema de la Ley 388 de 1997" Component={EsquemaLey} />
          <Route path="sistemas regulatorios/Participación ciudadana/Comportamiento electoral/Historico Bogotá" Component={HistoricoBogota} />
          <Route path="sistemas regulatorios/Organizaciones sociales" Component={OrganizacionesSociales} />
          <Route path="sistemas regulatorios/Participación ciudadana/Comportamiento electoral/Eleccionesregionales" Component={Eleccionesregionales} />

          {/* <Route path="marco institucional/Leyes de ordenamiento territorial/Concepto Plan de Ordenamiento Territorial año 2019" Component={ConceptoLey} /> */}
          <Route path="sistemas regulatorios/Estructura administrativa de Bogotá" Component={EstruturaAdmin} />
          <Route path="sistemas regulatorios/Estructura administrativa de Bogotá/Evolución de la estructura administrativa de Bogotá desde su fundación hasta el año 2021" Component={Evolucion} />

          <Route path='sistemas regulatorios/Estructura administrativa de Bogotá/Línea del tiempo Estructura Administrativa de Bogotá' Component={LineaTiempoiEA} />

          {/* Rutas Componente poblacional */}
          <Route path="Componente poblacional" Component={Poblacional} />
          <Route path='Componente poblacional/Conflicto - civilidad' Component={Conflicto} />
          <Route path='Componente poblacional/Conflicto - civilidad/ Bogotá asediada siglo XIX' Component={BogotaAscediada} />
          <Route path='Componente poblacional/Conflicto - civilidad/Caminos hacia la Independencia' Component={CaminoIndependencia} />
          <Route path='Componente poblacional/Conflicto - civilidad/ Demografía: violencia y urbanización' Component={Demografiavu} />
          <Route path='Componente poblacional/Conflicto - civilidad/ ¿Por qué tanta discordia?' Component={Discordia} />
          <Route path="Componente poblacional/demografía" Component={Demografia} />
          <Route path="Componente poblacional/demografía/Evolución demográfica de Colombia y Bogotá en ochenta años 1938 - 2018" Component={EvolucionDemografica} />
          <Route path="Componente poblacional/demografía/Series de población" Component={Series} />
          <Route path="Componente poblacional/Demografía/Crecimiento de la población (1790 - 2035)" Component={Crecimiento} />
          <Route path="Componente poblacional/Demografía/Ecuación compensadora de Bogotá" Component={Ecuacion} />
          <Route path="Componente poblacional/Demografía/Pirámides de distribución por edad y sexo" Component={Piramides} />
          <Route path="Componente poblacional/Demografía/Pirámides de distribución por edad y sexo/Pirámides de distribución por edad y sexo de Colombia o Bogotá" Component={PiramidesDistribucion} />
          <Route path="Componente poblacional/Demografía/Pirámides de distribución por edad y sexo/Comparador pirámides Colombia y Bogotá por censos" Component={PiramidesComparacion} />
          <Route path="Componente poblacional/Demografía/Indices demográficos" Component={Indices} />
          <Route path="Componente poblacional/Demografía/Proyecciones de población" Component={Proyecciones}></Route>
          <Route path='Componente poblacional/Estructura socioespacial' Component={SocioEspacial} />
          <Route path='Componente poblacional/Estructura socioespacial/Segregación espacial por Localidades' Component={Espacial} />
          <Route path='Componente poblacional/Estructura socioeconómica' Component={SocioEconomica} />
          <Route path='Componente poblacional/Estructura socioeconómica/Pobreza en Colombia y Bogotá' Component={AnalisisPob} />
          <Route path='/Componente-poblacional/Estructura-socioeconómica/Pobrezasabana' Component={Pobrezasabana} />
          <Route path='/Componente-poblacional/Estructura-socioeconómica/Fragmentacionpredial' Component={Fragmentacionpredial} />
          <Route path='Componente-poblacional/Estructura-socioeconómica/PIB' Component={PIB} />
          <Route path='/Componente-poblacional/Estructura-socioeconómica/Situacionfiscal' Component={Situacionfiscal} />

          {/* Rutas Componente territorial */}
          <Route path="Componente territorial" Component={Territorial} />
          <Route path="Componente territorial/Evolución de la huella urbana" Component={EvolucionHuella} />
          <Route path="Componente territorial/Indicadores urbanísticos" Component={IndicadoresUrban} />
          <Route path="Componente territorial/Estructura ecológica principal/evolucion" Component={EstructuraEP} />
           <Route path="/Componente territorial/Estructura ecológica principal/Sistemahidrico" Component={Sistemahidrico} />
          <Route path="/Componente territorial/Municipio estructura rural y region metropolitana/Municipio" Component={Municipio} />
          <Route path="/Componente territorial/Municipio estructura rural y region metropolitana/Estructura rural/mineria" Component={Mineria} />
          <Route path="Componente territorial/Municipio estructura rural y region metropolitana/Estructura rural/Floricultura" Component={Floricultura} />
          <Route path="/Componente territorial/Municipio estructura rural y region metropolitana/Estructura rural/Agricultura" Component={Agricultura} />
          <Route path="/Componente territorial/Estructura ecológica principal/Sistema ambiental/Potencialagricola" Component={Potencialagricola} />
          <Route path="Componente territorial/Estructura ecológica principal/Sistema ambiental/PotencialhidricoCCAM" Component={PotencialhidricoCCAM} />
          <Route path="Componente territorial/Estructura ecológica principal/Sistema ambiental/Potencialecosistemico" Component={Potencialecosistemico} />
          
          {/* Rutas Componente Bienestar */}
          <Route path="componente bienestar" Component={Bienestar} />
          <Route path="componente bienestar/infraestructura" Component={Infraestructura} />
          <Route path="componente bienestar/infraestructura/Sistema vial y de transporte" Component={SistemaV} />
          <Route path="componente bienestar/infraestructura/Sistema de servicios públicos" Component={SistemaS} />
          <Route path="componente bienestar/infraestructura/Sistema-de-servicios-públicos/Acueducto-y-Alcantarillado/Acueducto" Component={AguaYAcueducto} />
          <Route path="componente bienestar/infraestructura/Sistema-de-servicios-públicos/Acueducto-y-Alcantarillado/Acueductoclase" Component={Acueductoclase} />
          <Route path="componente bienestar/infraestructura/Sistema de servicios públicos/Energia" Component={Energia} />
          <Route path="componente bienestar/infraestructura/Sistema de servicios públicos/Gas" Component={SGas} />
          <Route path="componente bienestar/infraestructura/Sistema de servicios públicos/Telecomunicaciones" Component={Telecomunicaciones} />
          <Route path="componente bienestar/infraestructura/Sistema de servicios públicos/Basuras" Component={Basuras} />
          <Route path="componente bienestar/infraestructura/Sistema de espacio público" Component={SistemaEP} />
          <Route path="componente bienestar/infraestructura/Sistema de espacio público y equipamientos/Plazas" Component={Pppym} />

          <Route path="componente bienestar/Estructura urbana" Component={EstructuraUrb} />
          <Route path="componente bienestar/Estructura urbana/Sistema de equipamientos" Component={SistemaEquipamientos} />
          <Route path="/componente bienestar/Estructura Urbana/Sistema de equipamientos/Equipamentos" Component={Equipamientos} />
          <Route path="/componente bienestar/Estructura Urbana/Sistema de equipamientos/Salud en Bogotá" Component={SaludBogota} />
          <Route path="/componente bienestar/Estructura Urbana/Sistema de equipamientos/Iglesias" Component={Iglesias} />
          <Route path="/componente bienestar/Estructura Urbana/Sistema de equipamientos/Colegios" Component={Colegios} />
          <Route path="componente bienestar/Estructura urbana/Vivienda" Component={Vivienda} />
          <Route path="componente bienestar/Estructura-urbana/Vivienda/Estudiodevivienda" Component={Estudiodevivienda} />
          <Route path="componente bienestar/Estructura-urbana/Vivienda/Ejerciciodevivienda" Component={Ejerciciodevivienda} />
          <Route path="componente bienestar/Estructura-urbana/Tipologias urbanisticas" Component={TipologiaUrban} />
          <Route path="componente bienestar/Estructura urbana/Tipologias urbanisticas/Historia de barrios" Component={HistoriaBarrios} />
          <Route path="componente bienestar/Estructura urbana/Tipologias urbanisticas/Condiciones de habitabilidad UPZ" Component={CondicionesHab} />
          {/* <Route path="componente bienestar/Estructura urbana/Usos" Component={Usos} /> */}
          <Route path="/componente bienestar/Estructura urbana/Línea de tiempo Historia de la vivienda/Vivienda estatal" Component={Estatal} />
          <Route path="/componente bienestar/Estructura urbana/Línea de tiempo Historia de la vivienda/Vivienda privada" Component={Privada} />
          <Route path="/componente bienestar/Estructura urbana/Línea de tiempo Historia de la vivienda/Vivienda informal" Component={Informal} />
          <Route path="/componente bienestar/Estructura urbana/Comercio" Component={Comercio} />
          <Route path="/componente bienestar/Estructura urbana/Industria" Component={Industria} />
          
          
          <Route path="componente bienestar/Estructura urbana/Barrios y urbanizaciones" Component={DesarrolloUrb} />
          <Route path="/componente bienestar/Estructura urbana/Barrios y urbanizaciones/Urbanizaciones por decada" Component={ViviendaPP} />
          <Route path="/componente bienestar/Estructura urbana/Barrios y urbanizaciones/Análisis particulares" Component={Estudios} />
          <Route path="/componente bienestar/Estructura urbana/Barrios y urbanizaciones/Análisis generales" Component={Barrios} />
          <Route path="componente bienestar/Estructura urbana/Línea de tiempo Historia de la vivienda" Component={LineaTiempo} />
          <Route path="componente bienestar/Estructura urbana/Tratamientos y normas urbanísticas" Component={Tratamientos} />
          <Route path="componente bienestar/Estructura urbana/Tratamientos y normas urbanísticas/Conservación" Component={TraConservacion} />
          <Route path="componente bienestar/Estructura urbana/Tratamientos y normas urbanísticas/Renovación" Component={TraRenovacion} />
          <Route path="componente bienestar/Estructura urbana/Tratamientos y normas urbanísticas/Desarrollo" Component={TraDesarrollo} />

          <Route path="componente bienestar/instrumentos" Component={Instrumentos} />
          <Route path="componente bienestar/instrumentos/Planificación" Component={Planificacion} />
          <Route path="componente bienestar/instrumentos/Gestión" Component={Gestion} />
          <Route path="componente bienestar/instrumentos/Financiación" Component={Financiacion} />

          <Route path="componente bienestar/cercade" Component={cercade} />


          {/* Rutas Componente modelos urbanos */}
          <Route path="Modelos Urbanos" Component={Modelos} />
          <Route path="Modelos Urbanos/Bogotá Colonial" Component={BogotaColonial} />
          <Route path="Modelos Urbanos/Bogotá Republicana" Component={BogotaRepublicana} />
          <Route path="Modelos Urbanos/Bogotá Futura" Component={BogotaFutura}/>
          <Route path="/Modelos Urbanos/Visionsabana" Component={Visionsabana}/>

          {/* Rutas Componente noticias */}
          <Route path="noticias" Component={Noticias} />

          {/* Rutas Componente biblioteca */}

          <Route path="Repositorio/Libros" Component={Libros} />


        </Routes>
      </Layout>


    </Router>

  );
}
export default App;