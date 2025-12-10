import {format} from 'date-fns'
import './index.css'

const AppointmentItem = props => {
  const {appointmentDetails, toggleIsStarred} = props
  const {title, date, isStarred, id} = appointmentDetails

  const starImgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const onClickIsStarred = () => {
    toggleIsStarred(id)
  }

  const appointmentDate = date
    ? format(new Date(date), 'dd MMMM yyyy, EEEE')
    : ''

  return (
    <li className="appointment-item-container">
      <div className="title-star-container ">
        <p className="appointment">{title}</p>
        <button
          type="button"
          onClick={onClickIsStarred}
          data-testid="star"
          className="button"
        >
          <img src={starImgUrl} className="star-image" alt="star" />
        </button>
      </div>
      <p className="date">{appointmentDate}</p>
    </li>
  )
}

export default AppointmentItem
