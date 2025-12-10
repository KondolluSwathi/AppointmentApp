import {Component} from 'react'
import {v4} from 'uuid'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {
    titleInput: '',
    dateInput: '',
    appointmentsList: [],
    showStarred: false,
  }

  addStarredList = () => {
    this.setState(prev => ({showStarred: !prev.showStarred}))
  }

  toggleIsStarred = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(eachAppointment => {
        if (id === eachAppointment.id) {
          return {...eachAppointment, isStarred: !eachAppointment.isStarred}
        }
        return eachAppointment
      }),
    }))
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {titleInput, dateInput} = this.state
    const newAppointment = {
      id: v4(),
      title: titleInput,
      date: dateInput,
      isStarred: false,
    }

    this.setState(prevState => ({
      appointmentsList: [...prevState.appointmentsList, newAppointment],
      titleInput: '',
      dateInput: '',
    }))
  }

  onChangeDate = event => {
    this.setState({dateInput: event.target.value})
  }

  onChangeTitle = event => {
    this.setState({titleInput: event.target.value})
  }

  render() {
    const {titleInput, dateInput, appointmentsList, showStarred} = this.state

    const filterStarredList = showStarred
      ? appointmentsList.filter(each => each.isStarred)
      : appointmentsList

    return (
      <div className="app-container">
        <div className="appointment-container">
          <div className="appointment-card">
            <form className="form-container">
              <h1 className="main-heading">Add Appointment</h1>
              <label htmlFor="title" className="label">
                TITLE
              </label>
              <input
                type="text"
                id="title"
                placeholder="title"
                value={titleInput}
                onChange={this.onChangeTitle}
                className="text-input"
              />
              <label htmlFor="date-fns" className="label">
                DATE
              </label>
              <input
                type="date"
                id="date-fns"
                placeholder="dd/mm/yyyy"
                value={dateInput}
                onChange={this.onChangeDate}
                className="text-input"
              />
              <button
                type="submit"
                onClick={this.onAddAppointment}
                className="submit-btn"
              >
                Add
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png "
              alt="appointments"
            />
          </div>
          <hr className="line" />
          <div className="starred-container">
            <h2 className="heading">Appointments</h2>
            <button
              type="button"
              className="starred-btn"
              onClick={this.addStarredList}
            >
              Starred
            </button>
          </div>
          <ul className="appointment-items-list">
            {filterStarredList.map(eachItem => (
              <AppointmentItem
                key={eachItem.id}
                appointmentDetails={eachItem}
                toggleIsStarred={this.toggleIsStarred}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
