const Header = (props) => {
  return (<h1>{props.title}</h1>)
}

const Content = props => {
  return (
    <p>
        {props.title} {props.numOfExer}
      </p>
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
      <Content title={part1} numOfExer={exercises1}/>
      <Content title={part2} numOfExer={exercises2}/>
      <Content title={part3} numOfExer={exercises3}/>
      <Footer sum={exercises1 + exercises2 + exercises3}/>
    </div>
  )
}

export default App