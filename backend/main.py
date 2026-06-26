from fastapi import FastAPI,HTTPException,Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import desc
from sqlalchemy.orm import Session

from database import Base,engine,SessionLocal
from models import Task
from schemas import TaskCreate

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/tasks")
def create_task(task:TaskCreate, db: Session = Depends(get_db)):

    new_task=Task(
        title=task.title,
        description=task.description,
        status=task.status
    )

    db.add(new_task)

    db.commit()

    db.refresh(new_task)

    return new_task


@app.get("/tasks")
def get_tasks(db: Session = Depends(get_db)):

    return db.query(Task).order_by(desc(Task.created_at)).all()


@app.put("/tasks/{task_id}")
def update_task(task_id:int,task:TaskCreate, db: Session = Depends(get_db)):

    t=db.query(Task).filter(Task.id==task_id).first()

    if not t:

        raise HTTPException(status_code=404,detail="Task Not Found")

    t.title=task.title

    t.description=task.description

    t.status=task.status

    db.commit()

    return {"message":"Updated Successfully"}


@app.delete("/tasks/{task_id}")
def delete_task(task_id:int, db: Session = Depends(get_db)):

    t=db.query(Task).filter(Task.id==task_id).first()

    if not t:

        raise HTTPException(status_code=404,detail="Task Not Found")

    db.delete(t)

    db.commit()

    return {"message":"Deleted Successfully"}


@app.get("/stats")
def stats(db: Session = Depends(get_db)):

    tasks=db.query(Task).all()

    return{

        "total":len(tasks),

        "pending":len([i for i in tasks if i.status=="Pending"]),

        "progress":len([i for i in tasks if i.status=="In Progress"]),

        "completed":len([i for i in tasks if i.status=="Completed"])

    }