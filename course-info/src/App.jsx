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
      <Part title={props.part1.name} numOfExer={props.part1.exercises}/>
      <Part title={props.part2.name} numOfExer={props.part2.exercises}/>
      <Part title={props.part3.name} numOfExer={props.part3.exercises}/>
    </>
  )
}

const Footer = props => {
  return (<p>Number of exercises {props.sum}</p>)
}


const App = () => {
  const course = 'Half Stack application development'
  const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }

  return (
    <div>
      <Header title={course}/>
      <Content part1={part1} part2={part2} part3={part3}/>
      <Footer sum={part1.exercises + part2.exercises + part3.exercises}/>
    </div>
  )
}

export default App