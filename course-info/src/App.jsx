const Header = (props) => {
  return (<h1>{props.title}</h1>)
}

const Part = (props) => {
return (
    <p>
        {props.title} {props.numOfExer}
      </p>
  )
}

const Content = props => {
  return (
    <>
      <Part title={props.part1} numOfExer={props.exercises1}/>
      <Part title={props.part2} numOfExer={props.exercises2}/>
      <Part title={props.part3} numOfExer={props.exercises3}/>
    </>
  )
}

const Footer = props => {
  return (<p>Number of exercises {props.sum}</p>)
}


const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  return (
    <div>
      <Header title={course}/>
      <Content part1={part1} exercises1={exercises1} part2={part2} exercises2={exercises2} part3={part3} exercises3={exercises3}/>
      <Footer sum={exercises1 + exercises2 + exercises3}/>
    </div>
  )
}

export default App