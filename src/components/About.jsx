import { site } from '../data/site.js'

const skills = [
  'Aerial photography',
  'Automated waypoint and mapping missions with Litchi, Dronelink and DJI Fly Waypoints',
  'Photogrammetry: turning drone imagery into maps and 3D models with WebODM',
  'RAW capture and editing in Adobe Lightroom',
  'Panorama stitching in Hugin',
]

export default function About() {
  return (
    <section className="section section-alt" id="about" aria-labelledby="about-heading">
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2 id="about-heading">Pilot and craft</h2>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p>
            {site.name} is a certified EU drone pilot based in {site.location}. The work
            covers aerial photography, mapping and photogrammetry.
          </p>
          <p>
            He holds an EU A1/A3 and A2 remote pilot certificate, issued in the
            Netherlands, and has over 60 flight hours across a DJI Air 3 (with RC-N2
            controller) and previously a DJI Mini 2.
          </p>
          <p>
            He has been an OpenStreetMap editor since 2009.{' '}
            <a href={site.links.osm} rel="noreferrer">
              View the Walkingmage profile
            </a>
            .
          </p>
        </div>

        <dl className="fact-list">
          <div>
            <dt>Certificate</dt>
            <dd>EU A1/A3 and A2 remote pilot certificate, issued in the Netherlands</dd>
          </div>
          <div>
            <dt>Flight time</dt>
            <dd>Over 60 flight hours</dd>
          </div>
          <div>
            <dt>Aircraft</dt>
            <dd>DJI Air 3 with RC-N2 controller; previously DJI Mini 2</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
      </div>

      <div className="skills">
        <h3>Services and skills</h3>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
          <li>
            OpenStreetMap editor since 2009 (
            <a href={site.links.osm} rel="noreferrer">
              openstreetmap.org/user/Walkingmage
            </a>
            )
          </li>
        </ul>
      </div>
    </section>
  )
}
