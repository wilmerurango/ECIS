import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function PoliciesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al inicio
          </Link>
        </div>

        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow">
          <h1 className="text-3xl font-bold mb-6">Políticas de Privacidad y Términos de Uso</h1>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4">1. Políticas de Privacidad</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">1.1 Recopilación de Datos</h3>
                  <p className="text-gray-700">
                    WEAN Data SAS recopila información personal de los afiliados con el propósito de gestionar
                    adecuadamente los servicios ofrecidos. Los datos recopilados incluyen, pero no se limitan a:
                    nombres, documentos de identidad, información de contacto, fechas de afiliación, y datos
                    demográficos.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">1.2 Uso de la Información</h3>
                  <p className="text-gray-700">La información recopilada se utiliza exclusivamente para:</p>
                  <ul className="list-disc pl-6 mt-2 text-gray-700">
                    <li>Gestionar la afiliación y prestación de servicios</li>
                    <li>Cumplir con obligaciones legales y regulatorias</li>
                    <li>Generar estadísticas e informes internos</li>
                    <li>Mejorar la calidad de los servicios ofrecidos</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">1.3 Protección de Datos</h3>
                  <p className="text-gray-700">
                    WEAN Data SAS implementa medidas técnicas, administrativas y físicas para proteger la información
                    personal contra acceso no autorizado, alteración, divulgación o destrucción. Estas medidas incluyen:
                  </p>
                  <ul className="list-disc pl-6 mt-2 text-gray-700">
                    <li>Control de acceso basado en roles</li>
                    <li>Registro de auditoría de todas las actividades</li>
                    <li>Cifrado de datos sensibles</li>
                    <li>Capacitación regular del personal en materia de seguridad</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">1.4 Derechos de los Titulares</h3>
                  <p className="text-gray-700">Los titulares de los datos tienen derecho a:</p>
                  <ul className="list-disc pl-6 mt-2 text-gray-700">
                    <li>Conocer, actualizar y rectificar sus datos personales</li>
                    <li>Solicitar prueba de la autorización otorgada</li>
                    <li>Ser informados sobre el uso dado a sus datos</li>
                    <li>Revocar la autorización y/o solicitar la supresión de datos cuando sea procedente</li>
                    <li>Acceder gratuitamente a sus datos personales</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">2. Términos de Uso</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">2.1 Acceso al Sistema</h3>
                  <p className="text-gray-700">
                    El acceso al sistema WEAN Data SAS está restringido a usuarios autorizados. Cada usuario es
                    responsable de mantener la confidencialidad de sus credenciales de acceso y de todas las actividades
                    realizadas bajo su cuenta.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2.2 Uso Apropiado</h3>
                  <p className="text-gray-700">
                    Los usuarios se comprometen a utilizar el sistema únicamente para los fines previstos y de acuerdo
                    con las políticas y procedimientos establecidos. Está prohibido:
                  </p>
                  <ul className="list-disc pl-6 mt-2 text-gray-700">
                    <li>Intentar acceder a información no autorizada</li>
                    <li>Compartir credenciales de acceso</li>
                    <li>Realizar acciones que puedan comprometer la seguridad del sistema</li>
                    <li>Utilizar el sistema para fines no autorizados o ilegales</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2.3 Responsabilidades</h3>
                  <p className="text-gray-700">Los usuarios son responsables de:</p>
                  <ul className="list-disc pl-6 mt-2 text-gray-700">
                    <li>Verificar la exactitud de los datos ingresados</li>
                    <li>Reportar inmediatamente cualquier incidente de seguridad</li>
                    <li>Cumplir con todas las políticas y procedimientos establecidos</li>
                    <li>Mantener actualizada su información de contacto</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">2.4 Modificaciones</h3>
                  <p className="text-gray-700">
                    WEAN Data SAS se reserva el derecho de modificar estos términos de uso en cualquier momento. Los
                    cambios entrarán en vigor inmediatamente después de su publicación en el sistema. El uso continuado
                    del sistema después de dichos cambios constituye la aceptación de los mismos.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">3. Cumplimiento Normativo</h2>
              <p className="text-gray-700">
                WEAN Data SAS cumple con todas las leyes y regulaciones aplicables en materia de protección de datos
                personales, incluyendo pero no limitado a la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, así
                como las demás normas que las modifiquen o complementen.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">4. Contacto</h2>
              <p className="text-gray-700">
                Para cualquier consulta relacionada con estas políticas o para ejercer sus derechos como titular de
                datos personales, puede contactarnos a través de los siguientes medios:
              </p>
              <ul className="list-disc pl-6 mt-2 text-gray-700">
                <li>Correo electrónico: privacidad@weandata.com</li>
                <li>Teléfono: (601) 123-4567</li>
                <li>Dirección: Calle Principal #123, Bogotá, Colombia</li>
              </ul>
            </section>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">Última actualización: 3 de abril de 2023</p>
          </div>
        </div>
      </div>
    </div>
  )
}
