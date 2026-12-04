import FormErrors from '../form/form_errors'
import TextField from '../form/text_field'
import Button from '../form/button'
import { updateTournament } from '../admin/api_client'
import { useContext } from 'react'
import AccessContext from '../util/access_context'
import useForm from '../util/use_form'
import { formatDate } from '../util/date_util'

const PremiumPayDate = ({ tournament, onPayDateSet }) => {
  const accessContext = useContext(AccessContext)
  const { formOpen, data, errors, setErrors, openForm, closeForm, onFieldChange } = useForm()
  const currentDate = tournament.premiumPayDate
  const editedDate = data.premiumPayDate

  const submit = () => {
    updateTournament(accessContext, tournament.id, { premiumPayDate: editedDate }, (errors) => {
      if (errors) {
        setErrors(errors)
      } else {
        closeForm()
        onPayDateSet(editedDate)
      }
    })
  }

  const renderText = () => {
    const text = currentDate ? `Maksettu ${formatDate(currentDate)}` : 'Merkitse maksetuksi'
    return (
      <div className="tournament-item__title">
        <span onClick={() => openForm({ premiumPayDate: currentDate || '' })}>{text}</span>
      </div>
    )
  }

  const renderForm = () => {
    const canSubmit = currentDate !== editedDate
    return (
      <form className="form form--horizontal">
        <FormErrors errors={errors} />
        <div className="tournament-item__form">
          <TextField type="date" onChange={onFieldChange('premiumPayDate')} value={editedDate} />
          <div className="form__buttons">
            <Button label="Tallenna" onClick={submit} type="primary" disabled={!canSubmit} />
            <Button label="Peruuta" onClick={closeForm} type="normal" />
          </div>
        </div>
      </form>
    )
  }

  return (
    <div className="tournament-item">
      {formOpen && renderForm()}
      {!formOpen && renderText()}
    </div>
  )
}

export default PremiumPayDate
